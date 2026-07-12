let isPlaying = false;
let song = null;
let selectedFileName = "";

const selectedSong = document.getElementById("musicInput");
const volumeSlider = document.getElementById("volumeSlider");

async function loadCatalogue() {
    const songs = await window.catalogue.readSongs();

    const catalogueDiv = document.getElementById("songCatalogue");

    catalogueDiv.innerHTML = "";

    songs.forEach(songData => {

        const songElement = document.createElement("p");

        songElement.textContent = songData.title;

        songElement.addEventListener("click", () => {
            playMusic(songData);
        });

        catalogueDiv.appendChild(songElement);
    });
}

loadCatalogue();

selectedSong.addEventListener("click", async () => {

    const filePath = await window.catalogue.selectSong();

    if (!filePath) return;


    const fileName = filePath.split("\\").pop();


    await window.catalogue.saveSong(
        filePath,
        fileName
    );


    await loadCatalogue();

});

volumeSlider.addEventListener("input", function () {
    if (!song) return;

    song.volume = this.value / 100;
});

function playMusic(songData) {

    if (song) {
        song.pause();
    }

    song = new Audio("file:///" + songData.file.replace(/\\/g, "/"));

    song.volume = volumeSlider.value / 100;

    song.play()
        .then(() => {
            isPlaying = true;
        })
        .catch(err => {
            console.error(err);
        });
}

function stopMusic() {
    if (!song) return;

    song.pause();
    song.currentTime = 0;
    isPlaying = false;
}

async function addToCatalogue() {
    await window.catalogue.addSong(selectedFileName);
    await loadCatalogue();
}