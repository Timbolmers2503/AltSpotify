const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("fs");
const path = require("path");

// require("electron-reload")(__dirname, {
//     ignored: [/catalogue/]
// });

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    win.loadFile("index.html");
}

ipcMain.handle("add-song", async (event, songName) => {
    await fs.promises.appendFile(
        "catalogue/songs.txt",
        songName + "\n"
    );
});

ipcMain.handle("get-catalogue", async () => {
    return await fs.promises.readFile(
        "catalogue/songs.txt",
        "utf8"
    );
});

app.whenReady().then(createWindow);