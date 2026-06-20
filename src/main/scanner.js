const fs = require('fs').promises
const path = require('path')
const { SCAN_TARGETS } = require('./targets')

async function getFileStats(filePath) {
  try {
    const stat = await fs.stat(filePath)
    return stat
  } catch {
    return null
  }
}

function isOlderThan(stat, months) {
  const cutoff = Date.now() - months * 30 * 24 * 60 * 60 * 1000
  const lastAccess = stat.atimeMs || stat.mtimeMs
  return lastAccess < cutoff
}

async function walkDir(dirPath, months, results = []) {
  let entries
  try {
    entries = await fs.readdir(dirPath, { withFileTypes: true })
  } catch {
    return results
  }

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name)
    try {
      if (entry.isDirectory()) {
        await walkDir(fullPath, months, results)
      } else if (entry.isFile()) {
        const stat = await getFileStats(fullPath)
        if (stat && isOlderThan(stat, months)) {
          results.push({
            path: fullPath,
            size: stat.size,
            lastAccessed: stat.atimeMs,
            ext: path.extname(entry.name).toLowerCase() || '(no ext)'
          })
        }
      }
    } catch {
      // skip permission errors silently
    }
  }
  return results
}

async function scanTarget(target, months) {
  const paths = target.paths || (target.path ? [target.path] : [])
  let files = []

  for (const dirPath of paths) {
    try {
      await fs.access(dirPath)
      const found = await walkDir(dirPath, months)

      if (target.subPattern) {
        files = files.concat(found.filter(f => f.path.includes(target.subPattern)))
      } else if (target.excludes) {
        files = files.concat(
          found.filter(f => !target.excludes.some(ex => f.path.includes(ex)))
        )
      } else {
        files = files.concat(found)
      }
    } catch {
      // directory doesn't exist, skip
    }
  }

  return files
}

async function scanDirectories({ months = 1, targets = null } = {}) {
  const activeTargets = targets
    ? SCAN_TARGETS.filter(t => targets.includes(t.id))
    : SCAN_TARGETS

  const results = {}
  let totalSize = 0
  let totalFiles = 0

  for (const target of activeTargets) {
    const files = await scanTarget(target, months)
    const size = files.reduce((sum, f) => sum + f.size, 0)
    results[target.id] = {
      id: target.id,
      label: target.label,
      icon: target.icon,
      files,
      size,
      count: files.length
    }
    totalSize += size
    totalFiles += files.length
  }

  // build file type breakdown
  const extMap = {}
  for (const cat of Object.values(results)) {
    for (const f of cat.files) {
      if (!extMap[f.ext]) extMap[f.ext] = { ext: f.ext, size: 0, count: 0 }
      extMap[f.ext].size += f.size
      extMap[f.ext].count += f.count || 1
    }
  }

  const topTypes = Object.values(extMap)
    .sort((a, b) => b.size - a.size)

  return { categories: results, totalSize, totalFiles, topTypes }
}

module.exports = { scanDirectories }
