const TOP_TRACKS = [
  { title: "Guerrilla", album: "THE WORLD EP.1 : MOVEMENT", youtubeId: "2HcVZm_4qAI" },
  { title: "BOUNCY (K-HOT CHILLI PEPPERS)", album: "THE WORLD EP.2 : OUTLAW", youtubeId: "U0G5OA6ZH5w" },
  { title: "Crazy Form", album: "THE WORLD EP.FIN : WILL", youtubeId: "9t57C7NcjWo" },
  { title: "HALAZIA", album: "SPIN OFF : FROM THE WITNESS", youtubeId: "SszP3hlQ55Y" },
  { title: "Ice On My Teeth", album: "GOLDEN HOUR : Part.2", youtubeId: "5OflOlcHLb8" },
  { title: "Pirate King", album: "TREASURE EP.1 : All To Zero", youtubeId: "RqJ1rH9M5G0" },
  { title: "Say My Name", album: "TREASURE EP.2 : Zero To One", youtubeId: "nKU4OVH18mE" },
  { title: "WONDERLAND", album: "TREASURE EP.FIN : All To Action", youtubeId: "Z_BhMhZpAug" }
];

const tracklistContainer = document.getElementById("tracklistContainer");
const ytPlayer = document.getElementById("ytPlayer");
const currentVideoTitle = document.getElementById("currentVideoTitle");
const currentVideoAlbum = document.getElementById("currentVideoAlbum");
let currentTrackIndex = 0;

function loadVideo(idx, autoplay = false) {
  currentTrackIndex = (idx + TOP_TRACKS.length) % TOP_TRACKS.length;
  const t = TOP_TRACKS[currentTrackIndex];
  ytPlayer.src = `https://www.youtube.com/embed/${t.youtubeId}?rel=0${autoplay ? '&autoplay=1' : ''}`;
  currentVideoTitle.textContent = t.title;
  currentVideoAlbum.textContent = `${t.album} · Official MV`;
  renderTracklist();
}

function renderTracklist() {
  tracklistContainer.innerHTML = TOP_TRACKS.map((t, idx) => `
    <div class="track-row ${idx === currentTrackIndex ? 'playing' : ''}" data-index="${idx}">
      <span class="track-num">${String(idx + 1).padStart(2, '0')}</span>
      <div class="track-title-col">
        <strong>${t.title}</strong>
        <span>${t.album}</span>
      </div>
      <button class="track-play-btn">${idx === currentTrackIndex ? 'VIENDO' : 'VER MV'}</button>
    </div>
  `).join("");
  tracklistContainer.querySelectorAll(".track-row").forEach(row => {
    row.addEventListener("click", () => loadVideo(parseInt(row.dataset.index, 10), true));
  });
}

document.getElementById("prevVideoBtn").addEventListener("click", () => loadVideo(currentTrackIndex - 1, true));
document.getElementById("nextVideoBtn").addEventListener("click", () => loadVideo(currentTrackIndex + 1, true));
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));

loadVideo(0, false);
