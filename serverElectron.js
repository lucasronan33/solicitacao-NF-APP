
//ElectronJS
const { app, BrowserWindow } = require('electron')
const path = require('path')

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 1000,
        icon: 'icon.png',
        webPreferences: {
            nodeIntegration: true
        }
    })
    win.loadURL(`https://solicitacaonfshowmais.vercel.app/`)
}


app.whenReady().then(() => {
    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})