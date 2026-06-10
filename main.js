const { app, BrowserWindow, ipcMain } = require('electron');
const { exec } = require('child_process'); // <--- El poder real
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    fullscreen: true, // ¡Modo Big Picture automático!
    frame: false,     // Quita los bordes de ventana de Windows
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile(path.join(__dirname, 'HYPERION-OS.html'));
  
  // Descomenta para abrir DevTools (desarrollo)
  // win.webContents.openDevTools();
}

// Escuchamos la orden de Hyperion para lanzar un juego
ipcMain.on('launch-game', (event, path) => {
  console.log(`Ejecutando instancia en: ${path}`);
  
  // Comando mágico para abrir cualquier cosa en Windows/Mac/Linux
  const command = process.platform === 'win32' 
    ? `start "" "${path}"` 
    : process.platform === 'darwin' 
    ? `open "${path}"` 
    : `xdg-open "${path}"`;
  
  exec(command, (err) => {
    if (err) {
      console.error("Error al lanzar:", err);
      event.reply('launch-error', err.message);
    } else {
      event.reply('launch-success');
    }
  });
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
