let isPlaying = false;
let song = null;
let selectedFileName = "";

const selectedSong = document.getElementById("musicInput");
const volumeSlider = document.getElementById("volumeSlider");

async function loadCatalogue() {
    const songs = await window.catalogue.readSongs();

    const catalogueDiv = document.getElementById("songCatalogue");

    catalogueDiv.innerHTML = "";

    songs.split("\n").forEach(songName => {
        if (!songName.trim()) return;

        const songElement = document.createElement("p");

        songElement.textContent = songName;
        songElement.addEventListener('click', playMusic)

        catalogueDiv.appendChild(songElement);
    });
}

var myFancyFunction = function() {
    alert('you clicked me');
};

loadCatalogue();

selectedSong.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        selectedFileName = file.name;

        const fileUrl = URL.createObjectURL(file);

        song = new Audio(fileUrl);
        song.volume = volumeSlider.value / 100;

        console.log("Audio created:", song);

        addToCatalogue();
    }
});

volumeSlider.addEventListener("input", function () {
    if (!song) return;

    song.volume = this.value / 100;
});

function playMusic() {
    if (!song) {
        console.log("No song selected");
        return;
    }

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