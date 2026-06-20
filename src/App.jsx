import React, { useState } from 'react'
import Sidebar from './renderer/components/Sidebar'
import Dashboard from './renderer/components/Dashboard'
import ScanResults from './renderer/components/ScanResults'
import About from './renderer/components/About'
import './App.css'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [scanData, setScanData] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [months, setMonths] = useState(1)
  const [dnsStatus, setDnsStatus] = useState(null)

  async function handleScan() {
    setScanning(true)
    setScanData(null)
    setPage('results')
    try {
      const data = await window.api.scan({ months })
      setScanData(data)
    } catch (e) {
      console.error(e)
    }
    setScanning(false)
  }

  async function handleDelete(filePaths) {
    const result = await window.api.delete(filePaths)
    // re-scan after delete
    await handleScan()
    return result
  }

  async function handleFlushDNS() {
    setDnsStatus('loading')
    const result = await window.api.flushDNS()
    setDnsStatus(result.success ? 'success' : 'error')
    setTimeout(() => setDnsStatus(null), 3000)
  }

  return (
    <div className="app-shell">
      <div className="titlebar" />
      <Sidebar
        page={page}
        setPage={setPage}
        months={months}
        setMonths={setMonths}
        onScan={handleScan}
        scanning={scanning}
        onFlushDNS={handleFlushDNS}
        dnsStatus={dnsStatus}
      />
      <main className="main-content">
        {page === 'dashboard' && (
          <Dashboard
            scanData={scanData}
            onScan={handleScan}
            scanning={scanning}
            months={months}
            setMonths={setMonths}
          />
        )}
        {page === 'results' && (
          <ScanResults
            scanData={scanData}
            scanning={scanning}
            onDelete={handleDelete}
          />
        )}
        {page === 'about' && <About />}
      </main>
    </div>
  )
}
