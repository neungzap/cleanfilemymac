const { exec } = require('child_process')

function flushDNS() {
  return new Promise((resolve) => {
    const script = `do shell script "dscacheutil -flushcache && killall -HUP mDNSResponder" with administrator privileges`
    exec(`osascript -e '${script}'`, (err) => {
      if (err) {
        // user cancelled or wrong password
        resolve({ success: false, message: 'ยกเลิก หรือ password ไม่ถูกต้อง' })
      } else {
        resolve({ success: true, message: 'Flush DNS สำเร็จ' })
      }
    })
  })
}

module.exports = { flushDNS }
