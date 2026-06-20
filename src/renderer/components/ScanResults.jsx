import React, { useState } from 'react'
import { formatBytes } from '../utils'
import './ScanResults.css'

export default function ScanResults({ scanData, scanning, onDelete }) {
  const [selected, setSelected] = useState({})
  const [deleting, setDeleting] = useState(false)
  const [result, setResult] = useState(null)

  if (scanning) {
    return (
      <div className="scan-loading">
        <div className="spinner" />
        <p>กำลังสแกน...</p>
        <p className="scan-sub">ตรวจสอบไฟล์ที่ไม่ได้ใช้งาน</p>
      </div>
    )
  }

  if (!scanData) {
    return (
      <div className="scan-loading">
        <p className="scan-sub">กด "Scan Now" เพื่อเริ่มต้น</p>
      </div>
    )
  }

  const categories = Object.values(scanData.categories || {}).filter(c => c.count > 0)

  function toggleCategory(catId) {
    const cat = scanData.categories[catId]
    const allPaths = cat.files.map(f => f.path)
    const alreadyAll = allPaths.every(p => selected[p])
    const next = { ...selected }
    allPaths.forEach(p => {
      if (alreadyAll) delete next[p]
      else next[p] = true
    })
    setSelected(next)
  }

  function toggleFile(filePath) {
    const next = { ...selected }
    if (next[filePath]) delete next[filePath]
    else next[filePath] = true
    setSelected(next)
  }

  function selectAll() {
    const next = {}
    categories.forEach(cat => cat.files.forEach(f => { next[f.path] = true }))
    setSelected(next)
  }

  function clearAll() { setSelected({}) }

  const selectedPaths = Object.keys(selected)
  const selectedSize = categories.flatMap(c => c.files)
    .filter(f => selected[f.path])
    .reduce((sum, f) => sum + f.size, 0)

  async function handleDelete() {
    if (selectedPaths.length === 0) return
    setDeleting(true)
    setResult(null)
    const res = await onDelete(selectedPaths)
    setResult(res)
    setSelected({})
    setDeleting(false)
  }

  return (
    <div className="scan-results">
      <div className="results-header">
        <div>
          <h1 className="results-title">ไฟล์ที่พบ</h1>
          <p className="results-sub">
            {scanData.totalFiles.toLocaleString()} ไฟล์ · {formatBytes(scanData.totalSize)}
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-sm" onClick={selectAll}>เลือกทั้งหมด</button>
          <button className="btn-sm" onClick={clearAll}>ยกเลิก</button>
          <button
            className="btn-delete"
            onClick={handleDelete}
            disabled={selectedPaths.length === 0 || deleting}
          >
            {deleting
              ? '⏳ กำลังลบ...'
              : `🗑️ ลบ ${selectedPaths.length} ไฟล์ (${formatBytes(selectedSize)})`}
          </button>
        </div>
      </div>

      {result && (
        <div className={`result-banner ${result.failed?.length > 0 ? 'warn' : 'ok'}`}>
          ✅ ลบสำเร็จ {result.success?.length} ไฟล์
          {result.failed?.length > 0 && ` · ⚠️ ล้มเหลว ${result.failed.length} ไฟล์`}
          <span className="banner-note">ไฟล์ถูกย้ายไป Trash แล้ว (ยังไม่หายถาวร)</span>
        </div>
      )}

      <div className="category-list">
        {categories.map(cat => {
          const catPaths = cat.files.map(f => f.path)
          const checkedCount = catPaths.filter(p => selected[p]).length
          const allChecked = checkedCount === catPaths.length
          const partial = checkedCount > 0 && !allChecked

          return (
            <div key={cat.id} className="cat-section">
              <div className="cat-row" onClick={() => toggleCategory(cat.id)}>
                <input
                  type="checkbox"
                  checked={allChecked}
                  ref={el => { if (el) el.indeterminate = partial }}
                  onChange={() => toggleCategory(cat.id)}
                  onClick={e => e.stopPropagation()}
                />
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-name">{cat.label}</span>
                <span className="cat-meta">{cat.count} files</span>
                <span className="cat-size-badge">{formatBytes(cat.size)}</span>
              </div>

              <div className="file-list">
                {cat.files.slice(0, 100).map(f => (
                  <div key={f.path} className="file-row" onClick={() => toggleFile(f.path)}>
                    <input
                      type="checkbox"
                      checked={!!selected[f.path]}
                      onChange={() => toggleFile(f.path)}
                      onClick={e => e.stopPropagation()}
                    />
                    <span className="file-ext">{f.ext}</span>
                    <span className="file-path">{f.path.replace(/.*Library\//, '~/Library/')}</span>
                    <span className="file-size">{formatBytes(f.size)}</span>
                  </div>
                ))}
                {cat.files.length > 100 && (
                  <p className="more-files">... และอีก {cat.files.length - 100} ไฟล์</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
