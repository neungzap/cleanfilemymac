import React from 'react'
import './About.css'

export default function About() {
  return (
    <div className="about-wrap">
      <div className="about-card">
        <div className="about-icon">🧹</div>
        <h1 className="about-appname">CleanFile MyMac</h1>
        <p className="about-version">Version 1.0.0</p>

        <div className="about-divider" />

        <div className="about-author">
          <p className="about-name">Sittichai Taykum</p>
          <p className="about-cert">CCIE #67220</p>
          <a
            className="about-fb"
            href="https://facebook.com/neung.zap"
            onClick={e => { e.preventDefault(); window.open('https://facebook.com/neung.zap') }}
          >
            facebook.com/neung.zap
          </a>
        </div>

        <div className="about-divider" />

        <div className="about-badges">
          <span className="about-badge">✅ ลบผ่าน Trash เสมอ</span>
          <span className="about-badge">✅ ไม่แตะ System Files</span>
          <span className="about-badge">✅ ไม่แตะ Password / Cookies</span>
        </div>

        <p className="about-copy">© 2025 Sittichai Taykum · Built with Electron + React</p>
      </div>
    </div>
  )
}
