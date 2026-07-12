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
        const innerDiv = document.createElement("div");
        innerDiv.id = "innerDiv"

        const songElement = document.createElement("p");
        const inputAlbum = document.createElement("input");
        const albumElement = document.createElement("img");

        songElement.textContent = songData.title;

        inputAlbum.type = "file";
        albumElement.src = inputAlbum.value.toString();

        inputAlbum.addEventListener("change", () => {
            const file = inputAlbum.files[0];
            if (file) {
                albumElement.src = URL.createObjectURL(file);
            }
        })

        songElement.addEventListener("click", () => {
            playMusic(songData);
        });
        catalogueDiv.appendChild(innerDiv);

        innerDiv.appendChild(albumElement);
        innerDiv.appendChild(songElement);
        innerDiv.appendChild(inputAlbum);
    });
}

loadCatalogue();

selectedSong.addEventListener("click", async () => {

    const filePath = await window.catalogue.selectSong();

    if (!filePath) return;


    const fileName = filePath.split("\\").pop();

    await window.catalogue.saveSong(
        filePath,
        fileName,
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