const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const fs = require("fs");
const path = require("path");

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    win.loadFile("index.html");
}


const cataloguePath = path.join(__dirname, "catalogue");
const musicPath = path.join(cataloguePath, "music");
const jsonPath = path.join(cataloguePath, "songs.json");


ipcMain.handle("select-song", async () => {
    const result = await dialog.showOpenDialog({
        properties: ["openFile"],
        filters: [
            {
                name: "Audio bestanden",
                extensions: ["mp3", "wav", "ogg"]
            }
        ]
    });

    if (result.canceled) {
        return null;
    }

    return result.filePaths[0];
});


ipcMain.handle("save-song", async (event, filePath, fileName) => {

    console.log("Opslaan:", filePath, fileName);

    await fs.promises.mkdir(musicPath, {
        recursive: true
    });


    let songs = [];

    try {
        const data = await fs.promises.readFile(
            jsonPath,
            "utf8"
        );

        songs = JSON.parse(data);

    } catch {
        songs = [];
    }


    if (songs.some(song => song.title === fileName)) {
        return;
    }


    const destination = path.join(
        musicPath,
        fileName
    );


    await fs.promises.copyFile(
        filePath,
        destination
    );


    songs.push({
        title: fileName,
        file: destination
    });


    await fs.promises.writeFile(
        jsonPath,
        JSON.stringify(songs, null, 2)
    );
});

ipcMain.handle("get-catalogue", async () => {

    try {

        const data = await fs.promises.readFile(
            jsonPath,
            "utf8"
        );

        return JSON.parse(data);

    } catch {

        return [];

    }
});


app.whenReady().then(createWindow);