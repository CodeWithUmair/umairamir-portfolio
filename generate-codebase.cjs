// generate-codebase.cjs
// Run: node generate-codebase.cjs
// Output: codebase.md

const fs = require('fs')
const path = require('path')

// ─── Config ──────────────────────────────────────────────────────────────────

const OUTPUT_FILE = 'codebase.md'

const INCLUDE_EXTENSIONS = [
  '.ts', '.tsx', '.js', '.jsx',
  '.json', '.css', '.html', '.md',
  '.env', '.env.development', '.env.production',
  '.prisma', '.sql'
]

const EXCLUDE_DIRS = new Set([
  'node_modules', 'dist', 'build', '.git',
  '.next', 'coverage', '.turbo', 'out', '.cache', 'generated'
])

const EXCLUDE_FILES = new Set([
  'codebase.md', 'package-lock.json',
  'yarn.lock', 'pnpm-lock.yaml',
  'generate-codebase.cjs',
  'generate-codebase.js',
])

// Map extension → markdown code block language
const EXT_LANG = {
  '.ts':    'typescript',
  '.tsx':   'typescriptreact',
  '.js':    'javascript',
  '.jsx':   'javascriptreact',
  '.json':  'json',
  '.css':   'css',
  '.html':  'html',
  '.md':    'markdown',
  '.prisma':'prisma',
  '.sql':   'sql',
  '.env':   'dotenv',
  '.env.development': 'dotenv',
  '.env.production':  'dotenv',
}

// Files where we should NOT inject a comment (binary-ish or config formats)
const NO_INJECT = new Set([
  '.json', '.md', '.sql', '.html', '.env',
  '.env.development', '.env.production',
])

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getLanguage(filePath) {
  const base = path.basename(filePath)
  if (EXT_LANG[base]) return EXT_LANG[base]
  const ext = path.extname(filePath)
  return EXT_LANG[ext] || 'text'
}

function shouldInjectComment(filePath) {
  const base = path.basename(filePath)
  // env files - no inject
  if (base === '.env' || base.startsWith('.env.')) return false
  const ext = path.extname(filePath)
  return !NO_INJECT.has(ext)
}

function hasFilePathComment(content, filePath) {
  const lines = content.split('\n').slice(0, 5)
  const normalized = filePath.replace(/\\/g, '/')
  return lines.some(line => line.includes(normalized))
}

function injectPathComment(filePath, content, relativePath) {
  if (!shouldInjectComment(filePath)) return content
  if (hasFilePathComment(content, relativePath)) return content

  const comment = `// ${relativePath}`

  // If file already starts with a shebang, insert after it
  if (content.startsWith('#!')) {
    const newlineIndex = content.indexOf('\n')
    return content.slice(0, newlineIndex + 1) + comment + '\n' + content.slice(newlineIndex + 1)
  }

  return comment + '\n' + content
}

function collectFiles(dir, rootDir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })

  for (const entry of entries) {
    if (entry.name.startsWith('.') && entry.name !== '.env' &&
        !entry.name.startsWith('.env.')) continue
    if (EXCLUDE_DIRS.has(entry.name)) continue
    if (EXCLUDE_FILES.has(entry.name)) continue

    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      collectFiles(fullPath, rootDir, results)
    } else if (entry.isFile()) {
      const base = entry.name
      const ext = path.extname(base)
      const isEnvFile = base === '.env' ||
                        base === '.env.development' ||
                        base === '.env.production'

      if (INCLUDE_EXTENSIONS.includes(ext) || isEnvFile) {
        results.push(fullPath)
      }
    }
  }

  return results
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function generate() {
  const rootDir = process.cwd()
  const files = collectFiles(rootDir, rootDir)
  files.sort()

  const lines = []
  lines.push(`# Frontend Codebase\n`)
  lines.push(`> Generated: ${new Date().toISOString()}\n`)
  lines.push(`> Total files: ${files.length}\n\n`)

  let injectedCount = 0
  let skippedInject = []

  for (const filePath of files) {
    const relativePath = filePath
      .replace(rootDir + path.sep, '')
      .replace(/\\/g, '/')

    let content = fs.readFileSync(filePath, 'utf-8')
    const lang = getLanguage(filePath)

    const hadComment = hasFilePathComment(content, relativePath)

    // Auto-inject path comment into the actual file if missing
    if (!hadComment) {
      if (shouldInjectComment(filePath)) {
        const updated = injectPathComment(filePath, content, relativePath)
        fs.writeFileSync(filePath, updated, 'utf-8')
        content = updated
        injectedCount++
      } else {
        skippedInject.push(relativePath)
      }
    }

    lines.push(`## ${relativePath}\n`)
    lines.push('```' + lang)
    lines.push(content.trimEnd())
    lines.push('```\n')
  }

  // Note files that couldn't be injected (json, md, sql etc)
  if (skippedInject.length > 0) {
    lines.push('\n---\n')
    lines.push('## ℹ️ Files where path comment was NOT injected\n')
    lines.push('> These file types don\'t support `//` comments (.json, .md, .sql, .env etc):\n')
    skippedInject.forEach(f => lines.push(`- \`${f}\``))
    lines.push('')
  }

  const output = lines.join('\n')
  fs.writeFileSync(OUTPUT_FILE, output, 'utf-8')

  console.log(`✅ codebase.md generated — ${files.length} files`)
  if (injectedCount > 0) {
    console.log(`✏️  Path comment injected into ${injectedCount} files`)
  }
  if (skippedInject.length > 0) {
    console.log(`ℹ️  ${skippedInject.length} files skipped (no // comment support): ${skippedInject.join(', ')}`)
  }
}

generate()
