let isPlaying = false;
let song = null;
let selectedFileName = "";
let looping = false;

const selectedSong = document.getElementById("musicInput");
const volumeSlider = document.getElementById("volumeSlider");

async function loadCatalogue() {
    const songs = await window.catalogue.readSongs();

    const catalogueDiv = document.getElementById("songCatalogue");

    catalogueDiv.innerHTML = "";

    songs.forEach(songData => {
        const innerDiv = document.createElement("div");
        innerDiv.className = "innerDiv";

        const songName = document.createElement("p");
        songName.className = "songName";
        songName.textContent = songData.title;

        const inputAlbum = document.createElement("input");
        inputAlbum.type = "file";
        inputAlbum.className = "albumInput";

        const albumElement = document.createElement("img");
        albumElement.className = "diskImage";
        albumElement.src = "font/content/AlbumGrid.png";

        const albumCover = document.createElement("img");
        albumCover.className = "albumCover";

        const loopButton = document.createElement("button");
        loopButton.textContent = "Loop";  

        inputAlbum.addEventListener("change", () => {
            const file = inputAlbum.files[0];

            if (file) {
                albumCover.src = URL.createObjectURL(file);
            }
        });

        albumElement.addEventListener("click", () => {
            playMusic(songData);
        });

        loopButton.addEventListener("click", () => {
            toggleLoop();
        });

        albumCover.addEventListener("click", () => {
            playMusic(songData);
        });

        songName.addEventListener("click", () => {
            playMusic(songData);
        });

        innerDiv.appendChild(songName);
        innerDiv.appendChild(albumElement);
        innerDiv.appendChild(albumCover);
        innerDiv.appendChild(inputAlbum);
        innerDiv.appendChild(loopButton);

        catalogueDiv.appendChild(innerDiv);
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

    song.loop = looping;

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

function toggleLoop() {
    if (!song) return;

    looping = !looping;
}

async function addToCatalogue() {
    await window.catalogue.addSong(selectedFileName);
    await loadCatalogue();
}