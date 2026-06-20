import React from 'react'
import './Sidebar.css'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '◼' },
  { id: 'results', label: 'Scan Results', icon: '☰' },
  { id: 'about', label: 'About', icon: 'ℹ' }
]

export default function Sidebar({
  page, setPage, months, setMonths,
  onScan, scanning, onFlushDNS, dnsStatus
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">🧹</span>
        <span className="brand-name">CleanFile<br /><b>MyMac</b></span>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(n => (
          <button
            key={n.id}
            className={`nav-item ${page === n.id ? 'active' : ''}`}
            onClick={() => setPage(n.id)}
          >
            <span className="nav-icon">{n.icon}</span>
            {n.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-section">
        <p className="section-label">Time Filter</p>
        <select
          className="select"
          value={months}
          onChange={e => setMonths(Number(e.target.value))}
        >
          <option value={1}>Last 1 month</option>
          <option value={3}>Last 3 months</option>
          <option value={6}>Last 6 months</option>
        </select>
      </div>

      <button
        className={`btn-scan ${scanning ? 'scanning' : ''}`}
        onClick={onScan}
        disabled={scanning}
      >
        {scanning ? '⏳ Scanning...' : '🔍 Scan Now'}
      </button>

      <div className="sidebar-section dns-section">
        <p className="section-label">Network</p>
        <button
          className={`btn-dns ${dnsStatus}`}
          onClick={onFlushDNS}
          disabled={dnsStatus === 'loading'}
        >
          {dnsStatus === 'loading' && '⏳ Flushing...'}
          {dnsStatus === 'success' && '✅ DNS Flushed!'}
          {dnsStatus === 'error' && '❌ Cancelled'}
          {!dnsStatus && '🔒 Flush DNS Cache'}
        </button>
        <p className="dns-hint">ต้องใช้ Admin Password</p>
      </div>

      <div className="sidebar-footer">
        <p>v1.0.0 · Safe Cleaner</p>
      </div>
    </aside>
  )
}
