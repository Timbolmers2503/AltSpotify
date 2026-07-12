const { contextBridge, ipcRenderer } = require("electron");

console.log("preload loaded");

contextBridge.exposeInMainWorld("catalogue", {
    readSongs: () => ipcRenderer.invoke("get-catalogue"),
    addSong: (songName) => ipcRenderer.invoke("add-song", songName)
});