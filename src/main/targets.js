const os = require('os')
const path = require('path')

const HOME = os.homedir()

const SCAN_TARGETS = [
  {
    id: 'user_caches',
    label: 'App Caches',
    icon: '🗂️',
    path: path.join(HOME, 'Library/Caches'),
    excludes: [
      'Google/Chrome',
      'Firefox',
      'com.apple.Safari',
      'Microsoft Edge',
      'com.brave.Browser',
      'BraveSoftware'
    ]
  },
  {
    id: 'logs',
    label: 'Log Files',
    icon: '📋',
    path: path.join(HOME, 'Library/Logs')
  },
  {
    id: 'chrome',
    label: 'Chrome Cache',
    icon: '🌐',
    path: path.join(HOME, 'Library/Caches/Google/Chrome')
  },
  {
    id: 'safari',
    label: 'Safari Cache',
    icon: '🧭',
    path: path.join(HOME, 'Library/Caches/com.apple.Safari')
  },
  {
    id: 'firefox',
    label: 'Firefox Cache',
    icon: '🦊',
    paths: [
      path.join(HOME, 'Library/Caches/Firefox'),
      path.join(HOME, 'Library/Application Support/Firefox/Profiles')
    ],
    subPattern: 'cache2'
  },
  {
    id: 'edge',
    label: 'Edge Cache',
    icon: '🔷',
    path: path.join(HOME, 'Library/Caches/Microsoft Edge')
  },
  {
    id: 'brave',
    label: 'Brave Cache',
    icon: '🦁',
    paths: [
      path.join(HOME, 'Library/Caches/BraveSoftware'),
      path.join(HOME, 'Library/Caches/com.brave.Browser')
    ]
  },
  {
    id: 'xcode',
    label: 'Xcode DerivedData',
    icon: '🛠️',
    path: path.join(HOME, 'Library/Developer/Xcode/DerivedData')
  },
  {
    id: 'ios_sim',
    label: 'iOS Simulator',
    icon: '📱',
    path: path.join(HOME, 'Library/Developer/CoreSimulator/Devices')
  }
]

const SAFE_PREFIXES = [
  path.join(HOME, 'Library/Caches'),
  path.join(HOME, 'Library/Logs'),
  path.join(HOME, 'Library/Developer/Xcode/DerivedData'),
  path.join(HOME, 'Library/Developer/CoreSimulator/Devices')
]

function isSafePath(filePath) {
  return SAFE_PREFIXES.some(prefix => filePath.startsWith(prefix))
}

module.exports = { SCAN_TARGETS, isSafePath }
