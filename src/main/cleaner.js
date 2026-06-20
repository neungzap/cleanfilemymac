const { isSafePath } = require('./targets')

async function deleteFiles(filePaths) {
  // lazy-load trash to avoid startup cost
  const { default: trash } = await import('trash')

  const results = { success: [], failed: [], skipped: [] }

  for (const filePath of filePaths) {
    if (!isSafePath(filePath)) {
      results.skipped.push({ path: filePath, reason: 'outside safe scope' })
      continue
    }
    try {
      await trash(filePath)
      results.success.push(filePath)
    } catch (err) {
      results.failed.push({ path: filePath, error: err.message })
    }
  }

  return results
}

module.exports = { deleteFiles }
