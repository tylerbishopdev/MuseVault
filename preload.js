const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vault', {
  loadEntries: () => ipcRenderer.invoke('load-entries'),
  saveEntries: (entries) => ipcRenderer.invoke('save-entries', entries),
  getDataPath: () => ipcRenderer.invoke('get-data-path'),
  onMenuAction: (callback) => ipcRenderer.on('menu-action', (_, action) => callback(action)),
});
