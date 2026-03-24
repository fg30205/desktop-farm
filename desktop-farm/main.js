const { app, BrowserWindow, screen } = require('electron')

function createWindow () {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  
  const win = new BrowserWindow({
    width: 350,
    height: 400,
    x: width - 350,   // 放在螢幕右下角
    y: height - 400,
    transparent: true, // 背景透明
    frame: false,      // 無邊框
    alwaysOnTop: true, // 保持在最上層
    skipTaskbar: true, // 不顯示在工作列
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html')
}

// 解決透明視窗在某些系統上的硬體加速問題
app.disableHardwareAcceleration()

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
