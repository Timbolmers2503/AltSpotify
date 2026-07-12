const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("catalogue", {

    readSongs: () =>
        ipcRenderer.invoke("get-catalogue"),

    selectSong: () =>
        ipcRenderer.invoke("select-song"),

    saveSong: (filePath, fileName) =>
        ipcRenderer.invoke("save-song", filePath, fileName)

});