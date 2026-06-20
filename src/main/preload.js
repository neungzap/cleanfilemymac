const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  scan: (options) => ipcRenderer.invoke('scan', options),
  delete: (filePaths) => ipcRenderer.invoke('delete', filePaths),
  flushDNS: () => ipcRenderer.invoke('flush-dns')
})
