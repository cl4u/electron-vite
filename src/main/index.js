/*
 * @Author: rk
 * @Description:
 * @Date: 2025-09-02 16:08:02
 * @LastEditors: rk
 * @LastEditTime: 2025-09-04 10:01:28
 */
import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'

const login_width = 530
const register_height = 635
function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    icon,
    width: login_width,
    height: register_height,
    show: false,
    transparent: true,
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    resizable: false,
    frame: true,
    mediaAccess: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: false,
      webSecurity: false
    }
  })
  let isWindowExpanded = false
  // 当切换到主页面时，重置窗口状态
  ipcMain.on('toMain', (event, args) => {
    try {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.setResizable(true)
        process.nextTick(() => {
          const targetWidth = Math.floor((args.screenWidth / 5) * 3 + 120)
          const targetHeight = 600

          mainWindow.setSize(targetWidth, targetHeight)
          mainWindow.setMinimumSize(targetWidth, targetHeight)
          mainWindow.setMaximumSize(targetWidth + 50, 700)
          mainWindow.center()
          mainWindow.setMaximizable(true)
        })
        // 重置展开状态（默认是收缩状态）
        isWindowExpanded = false
      }
    } catch (error) {
      console.error('Error resizing window:', error)
    }
  })

  ipcMain.on('minimizing', (event, args) => {
    event.preventDefault() // 阻止默认最小化行为
    mainWindow.minimize() // 最小化到任务栏
  })

  ipcMain.on('expandWindow', (event, args) => {
    try {
      const targetWidth1 = Math.floor((args.screenWidth / 5) * 3 + 150)
      const targetWidth2 = Math.floor((args.screenWidth / 5) * 3 + 200)

      mainWindow.setResizable(true)

      if (!isWindowExpanded) {
        // 当前是收缩状态，展开窗口
        console.log('Expanding window to:', targetWidth2, 700)
        mainWindow.setSize(targetWidth2, 700)
        isWindowExpanded = true
      } else {
        // 当前是展开状态，收缩窗口
        console.log('Contracting window to:', targetWidth1, 600)
        mainWindow.setSize(targetWidth1, 600)
        isWindowExpanded = false
      }
    } catch (error) {
      console.error('Error in expandWindow:', error)
    }
  })

  // 当切换到登录页面时，重置窗口状态
  ipcMain.on('toLogin', (event, args) => {
    try {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.setMaximizable(false)
        process.nextTick(() => {
          mainWindow.setResizable(false)
          mainWindow.setSize(login_width, register_height)
          mainWindow.setMinimumSize(login_width, register_height)
          mainWindow.setMaximumSize(login_width, register_height)
          mainWindow.center()
        })
        // 重置展开状态
        isWindowExpanded = false
      }
    } catch (error) {
      console.error('Error restoring login window size:', error)
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
