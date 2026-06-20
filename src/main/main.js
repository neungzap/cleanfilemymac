const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
const { scanDirectories } = require('./scanner')
const { deleteFiles } = require('./cleaner')
const { flushDNS } = require('./dns')

const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    minWidth: 900,
    minHeight: 600,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#f5f5f7',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../../dist/index.html'))
  }
}

app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })

ipcMain.handle('scan', async (_, options) => {
  return await scanDirectories(options)
})

ipcMain.handle('delete', async (_, filePaths) => {
  return await deleteFiles(filePaths)
})

ipcMain.handle('flush-dns', async () => {
  return await flushDNS()
})
