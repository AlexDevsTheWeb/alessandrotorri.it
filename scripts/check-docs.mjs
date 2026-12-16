import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, relative, resolve, sep } from 'node:path'

const ROOT = process.cwd()
const WIKI = join(ROOT, 'docs/wiki')
const RAW = join(ROOT, 'docs/raw')
const ALLOWED_STATUS = new Set(['draft', 'stable', 'deprecated'])
const PROBLEMS = []
const counts = { pages: 0, links: 0 }

const toPosix = (value) => value.split(sep).join('/')
const display = (file) => toPosix(relative(ROOT, file))

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) walk(path, files)
    else if (path.endsWith('.md')) files.push(path)
  }
  return files
}

function report(file, line, message) {
  PROBLEMS.push(`${display(file)}:${line}: ${message}`)
}

function linksIn(file) {
  const links = []
  let inFence = false
  readFileSync(file, 'utf8').split('\n').forEach((text, index) => {
    if (/^\s*(```|~~~)/.test(text)) {
      inFence = !inFence
      return
    }
    if (inFence) return
    for (const match of text.matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      links.push({ target: match[1], line: index + 1 })
    }
  })
  return links
}

function resolveTarget(file, target) {
  const clean = target.split('#')[0].split('?')[0]
  if (!clean) return null
  let path = resolve(dirname(file), clean)
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.md')
  return path
}

function checkLinks(files) {
  for (const file of files) {
    for (const { target, line } of linksIn(file)) {
      counts.links += 1
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#') || target.startsWith('//')) continue
      if (target.startsWith('/')) {
        report(file, line, `root-absolute link "${target}"; use a path relative to this file`)
        continue
      }
      const path = resolveTarget(file, target)
      if (path && !existsSync(path)) report(file, line, `link target not found: ${target}`)
      if (path && file.startsWith(WIKI + sep) && relative(WIKI, path).startsWith('..')) {
        report(file, line, `link escapes the bundle: "${target}"; name the target as a repo-relative code path instead`)
      }
    }
  }
}

function checkIndex(file, pages) {
  const indexed = new Set()
  for (const { target } of linksIn(file)) {
    if (target.startsWith('/') || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const path = resolveTarget(file, target)
    if (path) indexed.add(path)
  }
  for (const page of pages) {
    if (['index.md', 'log.md'].includes(basename(page))) continue
    if (!indexed.has(resolve(page))) report(file, 1, `${toPosix(relative(WIKI, page))} is not linked from index.md`)
  }
}

function checkFrontmatter(files) {
  for (const file of files) {
    if (['index.md', 'log.md'].includes(basename(file))) continue
    const text = readFileSync(file, 'utf8')
    if (!text.startsWith('---\n')) {
      report(file, 1, 'missing frontmatter')
      continue
    }
    const block = text.split('---\n')[1]?.split('\n---')[0] ?? ''
    if (!/^type:\s*\S/m.test(block)) report(file, 1, 'missing non-empty type')
    const status = block.match(/^status:\s*(\S+)/m)?.[1]
    if (status && !ALLOWED_STATUS.has(status)) report(file, 1, `invalid status "${status}"`)
    if (!/^generated:\s*\{[^}]*\bby:\s*\S+[^}]*\bat:\s*\S+/m.test(block)) {
      report(file, 1, 'missing generated.by/generated.at')
    }
    const keys = [...block.matchAll(/^([A-Za-z0-9_-]+):/gm)].map((match) => match[1])
    for (const key of new Set(keys)) {
      if (keys.filter((candidate) => candidate === key).length > 1) report(file, 1, `duplicate frontmatter key "${key}"`)
    }
  }
}

function checkRawIndexes() {
  const rawIndex = join(RAW, 'index.md')
  const reviewIndex = join(RAW, 'reviews/index.md')
  if (!existsSync(rawIndex)) {
    report(rawIndex, 1, 'missing raw index')
    return
  }
  const rawLinks = new Set(linksIn(rawIndex).map(({ target }) => resolveTarget(rawIndex, target)))
  for (const file of readdirSync(RAW)) {
    if (!file.endsWith('.md') || ['index.md', 'README.md'].includes(file)) continue
    if (!rawLinks.has(resolve(RAW, file))) report(rawIndex, 1, `${file} is not linked from raw/index.md`)
  }
  if (existsSync(reviewIndex)) {
    const reviewLinks = new Set(linksIn(reviewIndex).map(({ target }) => resolveTarget(reviewIndex, target)))
    for (const file of readdirSync(join(RAW, 'reviews'))) {
      if (!file.endsWith('.md') || file === 'index.md') continue
      if (!reviewLinks.has(resolve(RAW, 'reviews', file))) report(reviewIndex, 1, `${file} is not linked from raw/reviews/index.md`)
    }
  }
}

const pages = walk(WIKI)
counts.pages = pages.length
checkFrontmatter(pages)
checkLinks([...pages, ...walk(RAW)])
checkIndex(join(WIKI, 'index.md'), pages)
checkRawIndexes()

const rootIndex = readFileSync(join(WIKI, 'index.md'), 'utf8')
if (!/^okf_version:\s*"0\.3"/m.test(rootIndex)) report(join(WIKI, 'index.md'), 1, 'okf_version must be "0.3"')

if (PROBLEMS.length) {
  console.error(`docs lint: ${PROBLEMS.length} problem(s)`)
  for (const problem of PROBLEMS) console.error(`  ${problem}`)
  process.exit(1)
}

console.log(`docs lint: OK (${counts.pages} pages, ${counts.links} links)`)
