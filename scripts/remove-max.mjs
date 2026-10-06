import { readdirSync, readFileSync, writeFileSync, statSync } from 'fs'
import { join } from 'path'

const blogDir = join(process.cwd(), 'app', 'blog')
const registryPath = join(process.cwd(), 'lib', 'content-registry.ts')

let changed = 0
const changedFiles = []

// ── Blog post transformations ────────────────────────────────────────────────

// 1. Remove Max object from co-author arrays (leaving Peter Hall)
const coAuthorMaxBlock = /\n\s*\{\s*\n\s*'@type':\s*'Person',\s*\n\s*name:\s*'Max DeLeonardis',\s*\n\s*url:\s*'https:\/\/austincrate\.com\/authors\/max-deleonardis',\s*\n\s*jobTitle:\s*'Marketing Manager',\s*\n\s*\},/g

// 2. Replace single-author Max object with Peter Hall
const singleAuthorMax = /author:\s*\{\s*\n\s*'@type':\s*'Person',\s*\n\s*name:\s*'Max DeLeonardis',\s*\n\s*url:\s*'https:\/\/austincrate\.com\/authors\/max-deleonardis',\s*\n\s*jobTitle:\s*'Marketing Manager',\s*\n\s*\},/g
const singleAuthorPeter = `author: {
      '@type': 'Person',
      name: 'Peter Hall',
      url: 'https://austincrate.com/authors/peter-hall',
      jobTitle: 'Owner & Master Crate Builder',
    },`

// 3. Co-author byline: "Peter Hall & Max DeLeonardis" → "Peter Hall"
const bylinePeterThenMax = /<Link href="\/authors\/peter-hall" className="text-emerald hover:underline">\s*\n\s*Peter Hall\s*\n\s*<\/Link>\{' '\}\s*\n\s*&amp;\{' '\}\s*\n\s*<Link href="\/authors\/max-deleonardis" className="text-emerald hover:underline">\s*\n\s*Max DeLeonardis\s*\n\s*<\/Link>/g
const bylinePeterOnly = `<Link href="/authors/peter-hall" className="text-emerald hover:underline">
                  Peter Hall
                </Link>`

// 4. Co-author byline: "Max DeLeonardis & Peter Hall" → "Peter Hall"
const bylineMaxThenPeter = /<Link href="\/authors\/max-deleonardis" className="text-emerald hover:underline">\s*\n\s*Max DeLeonardis\s*\n\s*<\/Link>\{' '\}\s*\n\s*&amp;\{' '\}\s*\n\s*<Link href="\/authors\/peter-hall" className="text-emerald hover:underline">\s*\n\s*Peter Hall\s*\n\s*<\/Link>/g

// 5. Single byline: Max → Peter
const singleBylineMax = /<Link href="\/authors\/max-deleonardis" className="text-emerald hover:underline">\s*\n\s*Max DeLeonardis\s*\n\s*<\/Link>/g
const singleBylinePeter = `<Link href="/authors/peter-hall" className="text-emerald hover:underline">
                  Peter Hall
                </Link>`

// 6. BlogSeoAtx props
const propAuthor = /author="Max DeLeonardis"/g
const propAuthorUrl = /authorUrl="\/authors\/max-deleonardis"/g
const propAuthorTitle = /authorTitle="Marketing Manager"/g

function transformBlog(content) {
  let c = content
  c = c.replace(coAuthorMaxBlock, '')
  c = c.replace(singleAuthorMax, singleAuthorPeter)
  c = c.replace(bylinePeterThenMax, bylinePeterOnly)
  c = c.replace(bylineMaxThenPeter, bylinePeterOnly)
  c = c.replace(singleBylineMax, singleBylinePeter)
  c = c.replace(propAuthor, 'author="Peter Hall"')
  c = c.replace(propAuthorUrl, 'authorUrl="/authors/peter-hall"')
  c = c.replace(propAuthorTitle, 'authorTitle="Owner & Master Crate Builder"')
  return c
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) {
      walk(p)
    } else if (/\.tsx?$/.test(name)) {
      const original = readFileSync(p, 'utf8')
      const content = transformBlog(original)
      if (content !== original) {
        writeFileSync(p, content)
        changed++
        changedFiles.push(p)
      }
    }
  }
}

walk(blogDir)

// ── Registry transformations ──────────────────────────────────────────────────
const regOriginal = readFileSync(registryPath, 'utf8')
let reg = regOriginal
reg = reg.replace(/author:\s*'Max-de',/g, "author: 'Peter Hall',")
reg = reg.replace(/author:\s*'Max DeLeonardis',/g, "author: 'Peter Hall',")
if (reg !== regOriginal) {
  writeFileSync(registryPath, reg)
  changed++
  changedFiles.push(registryPath)
}

console.log('changed files:', changed)
for (const f of changedFiles) console.log(' -', f)