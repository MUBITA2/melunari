// MELUNARI welcome message
console.log("Welcome to MELUNARI - Music Connects Us!");

// Highlight navigation links when selected
document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".navigation a").forEach(item => {
      item.style.color = "#dddded";
    });

    link.style.color = "#b68cff";
  });
});

// Explore button interaction
const exploreButton = document.querySelector(".explore-btn");

if (exploreButton) {
  exploreButton.addEventListener("click", () => {
    console.log("Welcome to the MELUNARI music world!");
  });
}
// MELUNARI Music Player
const audio = document.getElementById("melunari-audio");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");

const tracks = [
  {
    title: "03 May 2020",
    artist: "Tobias ToBeFree Frei",
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/03may2020-tobefree.mp3"
  },
  {
    title: "Gymnopédie No. 1",
    artist: "Kevin MacLeod",
    src: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No%201.mp3"
  }
];

let currentTrack = 0;


function loadTrack(index) {
  const track = tracks[index];

  if (!track || !audio) return;

  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  audio.load();
}

async function playCurrentTrack() {
  if (!audio) return;

  try {
    await audio.play();
  } catch (error) {
    trackArtist.textContent = "Playback could not start. Please try again.";
    console.error("MELUNARI playback error:", error);
  }
}

if (audio) {
  audio.addEventListener("error", () => {
    trackArtist.textContent = "This track is currently unavailable.";
  });
}

loadTrack(currentTrack);

// Automatically play the next track when a song ends
if (audio) {
  audio.addEventListener("ended", () => {
    currentTrack = shuffleEnabled
      ? getRandomTrack()
      : (currentTrack + 1) % tracks.length;

    loadTrack(currentTrack);
    updateActivePlaylistTrack();
    playCurrentTrack();
  });
}
// Previous and Next music buttons
const prevButton = document.getElementById("prev-track");
const nextButton = document.getElementById("next-track");

if (prevButton && nextButton) {
  prevButton.addEventListener("click", () => {
    currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrack);
    updateActivePlaylistTrack();
  });
nextButton.addEventListener("click", () => {
  currentTrack = shuffleEnabled
    ? getRandomTrack()
    : (currentTrack + 1) % tracks.length;

  loadTrack(currentTrack);
  updateActivePlaylistTrack();
  playCurrentTrack();
});
}
// MELUNARI Shuffle Mode
let shuffleEnabled = false;

const shuffleButton = document.getElementById("shuffle-track");

if (shuffleButton) {
  shuffleButton.addEventListener("click", () => {
    shuffleEnabled = !shuffleEnabled;

    shuffleButton.classList.toggle("active", shuffleEnabled);
    shuffleButton.textContent = shuffleEnabled
      ? "🔀 Shuffle ON"
      : "🔀 Shuffle OFF";
  });
}

// Select a random track different from the current one
function getRandomTrack() {
  if (tracks.length < 2) return currentTrack;

  let randomTrack;

  do {
    randomTrack = Math.floor(Math.random() * tracks.length);
  } while (randomTrack === currentTrack);

  return randomTrack;
}
// MELUNARI Playlist
const playlistTracks = document.getElementById("playlist-tracks");
function updateActivePlaylistTrack() {
  if (!playlistTracks) return;

  playlistTracks.querySelectorAll(".playlist-track").forEach((item, index) => {
    const isActive = index === currentTrack;

    item.classList.toggle("active", isActive);

    let indicator = item.querySelector(".now-playing");

    if (isActive) {
      if (!indicator) {
        indicator = document.createElement("span");
        indicator.className = "now-playing";
        indicator.textContent = "NOW PLAYING";
        item.insertBefore(indicator, item.querySelector("button"));
      }
    } else if (indicator) {
      indicator.remove();
    }
  });
}
if (playlistTracks) {
  tracks.forEach((track, index) => {
  const trackItem = document.createElement("div");
  trackItem.className = "playlist-track";

  trackItem.innerHTML = `
    <span>${track.title} - ${track.artist}</span>
    <span class="track-duration">Loading...</span>
    <button type="button">Play</button>
  `;
    const durationAudio = new Audio();

durationAudio.addEventListener("loadedmetadata", () => {
  const minutes = Math.floor(durationAudio.duration / 60);
  const seconds = Math.floor(durationAudio.duration % 60);

  trackItem.querySelector(".track-duration").textContent =
    `${minutes}:${String(seconds).padStart(2, "0")}`;
});

durationAudio.addEventListener("error", () => {
  trackItem.querySelector(".track-duration").textContent = "--:--";
});

durationAudio.src = track.src;
trackItem.querySelector("button").addEventListener("click", () => {
  currentTrack = index;
  loadTrack(currentTrack);
  updateActivePlaylistTrack();
  playCurrentTrack();
});
  

    playlistTracks.appendChild(trackItem);
});

  updateActivePlaylistTrack();
}
