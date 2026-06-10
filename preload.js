// preload.js - Mantiene la seguridad de Electron mientras permite comunicación IPC
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  launchGame: (path) => ipcRenderer.send('launch-game', path),
  onLaunchSuccess: (callback) => ipcRenderer.on('launch-success', callback),
  onLaunchError: (callback) => ipcRenderer.on('launch-error', (event, error) => callback(error))
});
