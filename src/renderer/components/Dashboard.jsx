import React, { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import { formatBytes } from '../utils'
import './Dashboard.css'

const COLORS = [
  '#0a84ff','#30d158','#ff9f0a','#ff453a','#bf5af2',
  '#5ac8fa','#ffd60a','#ff6961','#4cd964','#ac8e68',
  '#636366','#0a84ff','#30d158','#ff9f0a','#ff453a',
  '#bf5af2','#5ac8fa','#ffd60a','#ff6961','#4cd964',
  '#ac8e68','#636366','#0a84ff','#30d158','#ff9f0a',
  '#ff453a','#bf5af2','#5ac8fa','#ffd60a','#ff453a'
]

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const d = payload[0].payload
    return (
      <div className="chart-tooltip">
        <p className="tt-ext">{d.ext}</p>
        <p className="tt-size">{formatBytes(d.size)}</p>
        <p className="tt-count">{d.count} files</p>
      </div>
    )
  }
  return null
}

export default function Dashboard({ scanData, onScan, scanning, months, setMonths }) {
  const [topN, setTopN] = useState(10)

  if (!scanData) {
    return (
      <div className="dashboard-empty">
        <div className="empty-icon">🧹</div>
        <h1>CleanFile MyMac</h1>
        <p>สแกนไฟล์ที่ไม่จำเป็นบน Mac ของคุณอย่างปลอดภัย</p>
        <div className="empty-controls">
          <select className="filter-select" value={months} onChange={e => setMonths(Number(e.target.value))}>
            <option value={1}>ไฟล์ที่ไม่ได้ใช้ใน 1 เดือน</option>
            <option value={3}>ไฟล์ที่ไม่ได้ใช้ใน 3 เดือน</option>
            <option value={6}>ไฟล์ที่ไม่ได้ใช้ใน 6 เดือน</option>
          </select>
          <button className="btn-start" onClick={onScan} disabled={scanning}>
            {scanning ? '⏳ กำลังสแกน...' : '🔍 เริ่มสแกน'}
          </button>
        </div>
        <div className="safe-badges">
          <span className="badge">✅ ลบผ่าน Trash เสมอ</span>
          <span className="badge">✅ ไม่แตะ Password/Cookies</span>
          <span className="badge">✅ ไม่แตะ System Files</span>
        </div>
      </div>
    )
  }

  const { totalSize, totalFiles, topTypes, categories } = scanData
  const chartData = (topTypes || []).slice(0, topN).map((t, i) => ({
    ...t,
    fill: COLORS[i % COLORS.length]
  }))

  const categoryList = Object.values(categories || {}).filter(c => c.size > 0)

  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Scan Results</h1>
          <p className="dash-sub">พบไฟล์ที่ไม่ได้ใช้ใน {months} เดือนที่ผ่านมา</p>
        </div>
        <button className="btn-rescan" onClick={onScan} disabled={scanning}>
          {scanning ? '⏳' : '↺'} Rescan
        </button>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-label">พื้นที่ที่สามารถคืนได้</p>
          <p className="stat-value blue">{formatBytes(totalSize)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">จำนวนไฟล์</p>
          <p className="stat-value">{totalFiles.toLocaleString()}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">หมวดหมู่</p>
          <p className="stat-value">{categoryList.length}</p>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <h2 className="chart-title">Top File Types by Size</h2>
          <select
            className="topn-select"
            value={topN}
            onChange={e => setTopN(Number(e.target.value))}
          >
            <option value={10}>Top 10</option>
            <option value={20}>Top 20</option>
            <option value={30}>Top 30</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} margin={{ top: 8, right: 16, left: 8, bottom: 60 }}>
            <XAxis
              dataKey="ext"
              tick={{ fontSize: 11, fill: '#8e8e93' }}
              angle={-40}
              textAnchor="end"
              interval={0}
            />
            <YAxis
              tickFormatter={v => formatBytes(v, 0)}
              tick={{ fontSize: 11, fill: '#8e8e93' }}
              width={64}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(142,142,147,0.1)' }} />
            <Bar dataKey="size" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="category-grid">
        {categoryList.map(cat => (
          <div key={cat.id} className="cat-card">
            <span className="cat-icon">{cat.icon}</span>
            <div className="cat-info">
              <p className="cat-label">{cat.label}</p>
              <p className="cat-size">{formatBytes(cat.size)}</p>
            </div>
            <p className="cat-count">{cat.count} files</p>
          </div>
        ))}
      </div>
    </div>
  )
}
