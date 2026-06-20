# CleanFile MyMac 🧹

เครื่องมือทำความสะอาด macOS อย่างปลอดภัย — สแกน, แสดงผล Dashboard, และลบไฟล์ที่ไม่จำเป็น

---

## Features

- 🗂️ สแกน App Cache, Browser Cache, Log Files, Xcode DerivedData
- 📊 Dashboard แสดง Top 10 / 20 / 30 file types ที่กิน space มากที่สุด
- ⏱️ กรองตาม Last Accessed: 1 เดือน / 3 เดือน / 6 เดือน
- ☑️ Checkbox เลือกรายไฟล์หรือทั้งหมวด ก่อนลบจริง
- 🔒 Flush DNS Cache (ต้องใช้ Admin Password)
- ✅ Dry-safe: ลบผ่าน macOS Trash เสมอ — ไม่ใช้ `rm`

---

## ความปลอดภัย

| สิ่งที่ทำ | สิ่งที่ไม่ทำ |
|-----------|-------------|
| ลบผ่าน Trash ทุกครั้ง | ไม่ใช้ `rm` โดยตรง |
| scan แค่ ~/Library/Caches, ~/Library/Logs | ไม่แตะ /System, /Library |
| ตรวจ safe path ก่อนลบทุกไฟล์ | ไม่แตะ Password / Cookies / Bookmarks |
| DNS flush ผ่าน osascript (macOS dialog) | ไม่ hardcode sudo password |

---

## Directories ที่สแกน

| Path | หมวด |
|------|------|
| `~/Library/Caches/` | App Caches ทั่วไป |
| `~/Library/Caches/Google/Chrome/` | Chrome Cache |
| `~/Library/Caches/com.apple.Safari/` | Safari Cache |
| `~/Library/Caches/Firefox/` | Firefox Cache |
| `~/Library/Caches/Microsoft Edge/` | Edge Cache |
| `~/Library/Caches/BraveSoftware/` | Brave Cache |
| `~/Library/Logs/` | Log Files |
| `~/Library/Developer/Xcode/DerivedData/` | Xcode Build Cache |
| `~/Library/Developer/CoreSimulator/Devices/` | iOS Simulator |

---

## Requirements

- macOS 12.0+
- Node.js 18+ (สำหรับ development เท่านั้น)

---

## Install & Run (Development)

```bash
# 1. ติดตั้ง Node.js จาก https://nodejs.org

# 2. ติดตั้ง dependencies
npm install

# 3. รันแอป
npm start
```

---

## Build เป็น .app (ใช้งานจริง)

```bash
npm run build
```

ได้ไฟล์ที่ `dist/CleanFileMy Mac.dmg`

**ติดตั้งครั้งแรก:** right-click → Open → Open (ข้าม Gatekeeper)

---

## DNS Flush

กด "🔒 Flush DNS Cache" ใน Sidebar
macOS จะแสดง dialog ขอ Admin Password โดยอัตโนมัติ

คำสั่งที่รันเบื้องหลัง:
```bash
dscacheutil -flushcache
killall -HUP mDNSResponder
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop Shell | Electron 28 |
| UI Framework | React 18 |
| Charts | Recharts |
| File Deletion | trash (npm) — ส่งไป Trash ไม่ใช่ rm |
| Styling | CSS (macOS native feel) |
| Build | electron-builder → .dmg |
