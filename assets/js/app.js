// ==========================================================================
// ATEEZ — TREASURE VOYAGE | Data & Interactive Logic
// ==========================================================================

const ATEEZ_MEMBERS = [
  {
    id: "hongjoong",
    stageName: "Hongjoong",
    fullName: "Kim Hong-joong (김홍중)",
    role: "Capitán · Líder · Rapero · Productor",
    birth: "7 de noviembre de 1998",
    origin: "Anyang, Corea del Sur",
    mbti: "INFP",
    aniteez: "JOONGrami",
    height: "172 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/20230715_ATEEZ_Hongjoong.jpg/800px-20230715_ATEEZ_Hongjoong.jpg",
    bio: "El capitán indiscutible del barco. Hongjoong fue el primer aprendiz de KQ Entertainment en ser parte del proyecto que se convertiría en ATEEZ. Es el compositor y productor principal de gran parte de la discografía del grupo, además de destacar por su visión estética, su amor por la moda y su presencia magnética en el escenario.",
    facts: [
      "Compuso más de 40 canciones antes de debutar oficialmente.",
      "Es un apasionado del diseño de moda; suele personalizar su propia ropa y accesorios.",
      "Su esmalte de uñas en el dedo meñique es un símbolo de la campaña 'Polished Man' contra el maltrato infantil."
    ]
  },
  {
    id: "seonghwa",
    stageName: "Seonghwa",
    fullName: "Park Seong-hwa (박성화)",
    role: "Vocalista · Visual · Bailarín",
    birth: "3 de abril de 1998",
    origin: "Jinju, Corea del Sur",
    mbti: "ENFJ",
    aniteez: "DDEONGbyeoli",
    height: "178 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/20230715_ATEEZ_Seonghwa.jpg/800px-20230715_ATEEZ_Seonghwa.jpg",
    bio: "El miembro mayor y el pilar emocional de la tripulación. Seonghwa combina una elegancia escénica imponente con una dualidad vocal capaz de pasar de notas suaves y melódicas a interpretaciones intensas y teatrales. Entre ATINY es conocido por su calidez y su dedicación obsesiva al detalle en cada actuación.",
    facts: [
      "Es famoso por su colección de figuras de Star Wars y sets de LEGO.",
      "Su nombre significa 'estrella' (Seong) y 'convertirse' (Hwa): convertirse en una estrella.",
      "Originalmente audicionó como rapero, pero debutó brillando como vocalista."
    ]
  },
  {
    id: "yunho",
    stageName: "Yunho",
    fullName: "Jeong Yun-ho (정윤호)",
    role: "Bailarín Principal · Vocalista",
    birth: "23 de marzo de 1999",
    origin: "Gwangju, Corea del Sur",
    mbti: "ENFJ",
    aniteez: "TYUdeongi",
    height: "186 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/20230715_ATEEZ_Yunho.jpg/800px-20230715_ATEEZ_Yunho.jpg",
    bio: "El motor coreográfico de ATEEZ. Yunho posee una precisión y una energía arrolladora en cada paso, siendo el encargado habitual de guiar las prácticas de baile. Además de su talento musical, incursionó con éxito en la actuación protagonizando el drama 'Imitation'.",
    facts: [
      "Se graduó de la prestigiosa School of Performing Arts Seoul (SOPA).",
      "Asistió a la misma academia de baile que Mingi en Gwangju antes de unirse a KQ.",
      "Es conocido como el 'Golden Retriever' del grupo por su carácter optimista y protector."
    ]
  },
  {
    id: "yeosang",
    stageName: "Yeosang",
    fullName: "Kang Yeo-sang (강여상)",
    role: "Vocalista · Bailarín · Visual",
    birth: "15 de junio de 1999",
    origin: "Pohang, Corea del Sur",
    mbti: "ISFP",
    aniteez: "HETmongi",
    height: "174 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/20230715_ATEEZ_Yeosang.jpg/800px-20230715_ATEEZ_Yeosang.jpg",
    bio: "Dueño de uno de los timbres barítonos más distintivos de la cuarta generación del K-pop. Yeosang aporta profundidad sonora y una presencia visual de escultura. Su crecimiento artístico a lo largo de las eras ha sido uno de los más admirados por los fans.",
    facts: [
      "Es amigo cercano de Wooyoung desde hace años; ambos fueron aprendices juntos antes de KQ.",
      "Fue MC oficial del programa musical 'The Show' durante más de dos años.",
      "Le apasionan los drones y suele llevar su colección en los descansos."
    ]
  },
  {
    id: "san",
    stageName: "San",
    fullName: "Choi San (최산)",
    role: "Vocalista · Intérprete Principal",
    birth: "10 de julio de 1999",
    origin: "Namhae, Corea del Sur",
    mbti: "INFP",
    aniteez: "SANdeoki",
    height: "176 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/20230715_ATEEZ_San.jpg/800px-20230715_ATEEZ_San.jpg",
    bio: "Famoso mundialmente por su entrega absoluta en el escenario. San transforma cada canción en una obra de teatro física, con expresiones faciales y un control corporal que se han vuelto virales una y otra vez. Fuera del reflector, es uno de los miembros más afectuosos y reflexivos.",
    facts: [
      "Su padre era dueño de un estudio de Taekwondo y San tiene cinturón negro de tercer dan.",
      "Su nombre significa 'Montaña' en coreano, elegido por su padre para que sea un refugio seguro.",
      "Es embajador cultural de su ciudad natal, el condado de Namhae."
    ]
  },
  {
    id: "mingi",
    stageName: "Mingi",
    fullName: "Song Min-gi (송민기)",
    role: "Rapero Principal · Bailarín",
    birth: "9 de agosto de 1999",
    origin: "Incheon, Corea del Sur",
    mbti: "ENTP",
    aniteez: "bbyongMING",
    height: "184 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/20230715_ATEEZ_Mingi.jpg/800px-20230715_ATEEZ_Mingi.jpg",
    bio: "La voz grave e inconfundible que dispara la adrenalina en los versos de ATEEZ. Mingi coescribe la gran mayoría de sus propios raps y es un pilar clave en la identidad sonora del grupo. En el escenario proyecta una fuerza arrolladora que contrasta con su personalidad tímida y bromista.",
    facts: [
      "Antes de debutar, soñaba con ser compositor de hip-hop y productor musical.",
      "Es fanático de los saunas coreanos (jjimjilbang) y de dormir largo rato.",
      "Su icónico grito 'Fix on!' se ha convertido en su firma en casi todas las canciones."
    ]
  },
  {
    id: "wooyoung",
    stageName: "Wooyoung",
    fullName: "Jung Woo-young (정우영)",
    role: "Bailarín Principal · Vocalista",
    birth: "26 de noviembre de 1999",
    origin: "Ilsan, Corea del Sur",
    mbti: "ENFJ",
    aniteez: "WOOYOnyang",
    height: "173 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/20230715_ATEEZ_Wooyoung.jpg/800px-20230715_ATEEZ_Wooyoung.jpg",
    bio: "Carisma puro y energía inagotable. Wooyoung fue elegido como 'Artist of the Month' por Studio Choom gracias a su impresionante versatilidad en la danza. Es el pegamento social de la tripulación y alguien que nunca pasa desapercibido en un escenario.",
    facts: [
      "Es conocido por su risa contagiosa y por ser el miembro más ruidoso del dormitorio.",
      "Tiene una habilidad natural para la cocina y disfruta preparar platos para los demás.",
      "Prometió que seguiría a Yeosang a cualquier agencia; juntos se unieron a KQ."
    ]
  },
  {
    id: "jongho",
    stageName: "Jongho",
    fullName: "Choi Jong-ho (최종호)",
    role: "Vocalista Principal · Maknae",
    birth: "12 de octubre de 2000",
    origin: "Seúl, Corea del Sur",
    mbti: "ISFP",
    aniteez: "JJONGbear",
    height: "176 cm",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/20230715_ATEEZ_Jongho.jpg/800px-20230715_ATEEZ_Jongho.jpg",
    bio: "La potencia vocal más respetada de su generación. El miembro más joven (maknae) del grupo domina notas altas imposibles en vivo mientras ejecuta coreografías exigentes sin perder el aliento. Su fuerza física y su madurez musical son legendarias entre ATINY.",
    facts: [
      "Es famoso por partir manzanas con sus manos mientras canta notas agudas.",
      "Antes de dedicarse a la música, jugó baloncesto y fútbol a nivel competitivo.",
      "Es un gran admirador de las baladas clásicas coreanas y los dramas."
    ]
  }
];

const TOP_TRACKS = [
  {
    id: 1,
    title: "Guerrilla",
    album: "THE WORLD EP.1 : MOVEMENT",
    era: "2022 · Cyberpunk Pirate",
    duration: "3:16",
    seconds: 196,
    baseFreq: 110.0,
    chord: [110, 130.81, 164.81, 220]
  },
  {
    id: 2,
    title: "BOUNCY (K-HOT CHILLI PEPPERS)",
    album: "THE WORLD EP.2 : OUTLAW",
    era: "2023 · Outlaw",
    duration: "3:07",
    seconds: 187,
    baseFreq: 123.47,
    chord: [123.47, 146.83, 185.0, 246.94]
  },
  {
    id: 3,
    title: "Crazy Form",
    album: "THE WORLD EP.FIN : WILL",
    era: "2023 · Finale",
    duration: "3:17",
    seconds: 197,
    baseFreq: 98.0,
    chord: [98.0, 116.54, 146.83, 196.0]
  },
  {
    id: 4,
    title: "HALAZIA",
    album: "SPIN OFF : FROM THE WITNESS",
    era: "2022 · Dystopian",
    duration: "3:18",
    seconds: 198,
    baseFreq: 87.31,
    chord: [87.31, 103.83, 130.81, 174.61]
  },
  {
    id: 5,
    title: "Ice On My Teeth",
    album: "GOLDEN HOUR : Part.2",
    era: "2024 · Golden Hour",
    duration: "2:46",
    seconds: 166,
    baseFreq: 130.81,
    chord: [130.81, 155.56, 196.0, 261.63]
  },
  {
    id: 6,
    title: "Pirate King",
    album: "TREASURE EP.1 : All To Zero",
    era: "2018 · Debut",
    duration: "3:15",
    seconds: 195,
    baseFreq: 103.83,
    chord: [103.83, 123.47, 155.56, 207.65]
  },
  {
    id: 7,
    title: "Say My Name",
    album: "TREASURE EP.2 : Zero To One",
    era: "2019 · Treasure",
    duration: "3:42",
    seconds: 222,
    baseFreq: 116.54,
    chord: [116.54, 138.59, 174.61, 233.08]
  },
  {
    id: 8,
    title: "WONDERLAND",
    album: "TREASURE EP.FIN : All To Action",
    era: "2019 · Action",
    duration: "3:19",
    seconds: 199,
    baseFreq: 146.83,
    chord: [146.83, 174.61, 220.0, 293.66]
  }
];

// DOM References
const crewTabsNav = document.getElementById("crewTabsNav");
const memberDossier = document.getElementById("memberDossier");
const tracklistContainer = document.getElementById("tracklistContainer");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Render Crew Tabs
function renderCrewTabs() {
  crewTabsNav.innerHTML = ATEEZ_MEMBERS.map((m, idx) => `
    <button class="crew-tab-btn ${idx === 0 ? 'active' : ''}" data-id="${m.id}">
      ${m.stageName}
      <span>${m.aniteez}</span>
    </button>
  `).join("");

  crewTabsNav.querySelectorAll(".crew-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      crewTabsNav.querySelectorAll(".crew-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const member = ATEEZ_MEMBERS.find(m => m.id === btn.dataset.id);
      renderMemberDossier(member);
    });
  });
}

// Render Active Member Dossier
function renderMemberDossier(m) {
  const fallbackImg = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80";
  memberDossier.innerHTML = `
    <div class="member-photo-col">
      <img src="${m.photo}" alt="${m.stageName} de ATEEZ" onerror="this.onerror=null; this.src='${fallbackImg}';" />
      <div class="member-badge-overlay">
        <span class="member-role-tag">${m.role.split(" · ")[0]}</span>
        <span class="aniteez-tag">ANITEEZ: ${m.aniteez}</span>
      </div>
    </div>
    <div class="member-info-col">
      <div>
        <h3 class="member-stage-name">${m.stageName}</h3>
        <p class="member-full-name">${m.fullName}</p>
        <div class="member-specs">
          <div class="spec-item"><label>Posición</label><span>${m.role}</span></div>
          <div class="spec-item"><label>Nacimiento</label><span>${m.birth}</span></div>
          <div class="spec-item"><label>Origen</label><span>${m.origin}</span></div>
          <div class="spec-item"><label>MBTI / Estatura</label><span>${m.mbti} · ${m.height}</span></div>
        </div>
        <p class="member-bio">${m.bio}</p>
      </div>
      <div class="member-facts-box">
        <h4>Bitácora · Datos clave</h4>
        <ul>
          ${m.facts.map(f => `<li>${f}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

// Render Tracklist
let currentTrackIndex = 0;
let isPlaying = false;
let currentTime = 0;
let timerInterval = null;
let audioCtx = null;
let activeOscillators = [];
let masterGain = null;

function renderTracklist() {
  tracklistContainer.innerHTML = TOP_TRACKS.map((t, idx) => `
    <div class="track-row ${idx === currentTrackIndex && isPlaying ? 'playing' : ''}" data-index="${idx}">
      <span class="track-num">${String(idx + 1).padStart(2, '0')}</span>
      <div class="track-title-col">
        <strong>${t.title}</strong>
        <span>${t.album}</span>
      </div>
      <span class="track-era">${t.era}</span>
      <span class="track-duration">${t.duration}</span>
      <button class="track-play-btn">${idx === currentTrackIndex && isPlaying ? 'PAUSA' : 'PLAY'}</button>
    </div>
  `).join("");

  tracklistContainer.querySelectorAll(".track-row").forEach(row => {
    row.addEventListener("click", () => {
      const idx = parseInt(row.dataset.index, 10);
      if (idx === currentTrackIndex && isPlaying) {
        pauseTrack();
      } else {
        loadAndPlayTrack(idx);
      }
    });
  });
}

// Dynamic Audio Synthesizer (Ambient Pirate-Synth Chord Preview so audio works locally without broken external mp3s)
function initAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = document.getElementById("volumeSlider").value / 100 * 0.12;
    masterGain.connect(audioCtx.destination);
  }
}

function startSynthChord(track) {
  stopSynthChord();
  initAudioContext();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  const now = audioCtx.currentTime;
  track.chord.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = i === 0 ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle low-pass warmth
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.exponentialRampToValueAtTime(0.25 / track.chord.length, now + 0.8);

    osc.connect(filter);
    filter.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start(now);
    activeOscillators.push({ osc, oscGain });
  });
}

function stopSynthChord() {
  activeOscillators.forEach(({ osc, oscGain }) => {
    try {
      const now = audioCtx.currentTime;
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      osc.stop(now + 0.3);
    } catch (e) {}
  });
  activeOscillators = [];
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function updatePlayerUI() {
  const track = TOP_TRACKS[currentTrackIndex];
  document.getElementById("playerTitle").textContent = track.title;
  document.getElementById("playerAlbum").textContent = track.album;
  document.getElementById("playerDuration").textContent = track.duration;
  document.getElementById("playerCurrentTime").textContent = formatTime(currentTime);
  document.getElementById("playerPlayBtn").textContent = isPlaying ? "❚❚" : "▶";
  
  const disc = document.getElementById("playerDisc");
  if (isPlaying) disc.classList.add("spinning");
  else disc.classList.remove("spinning");

  const pct = (currentTime / track.seconds) * 100;
  document.getElementById("progressFill").style.width = `${Math.min(pct, 100)}%`;

  renderTracklist();
}

function loadAndPlayTrack(idx) {
  currentTrackIndex = idx;
  currentTime = 0;
  isPlaying = true;
  startSynthChord(TOP_TRACKS[idx]);
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (isPlaying) {
      currentTime += 1;
      if (currentTime >= TOP_TRACKS[currentTrackIndex].seconds) {
        nextTrack();
      } else {
        document.getElementById("playerCurrentTime").textContent = formatTime(currentTime);
        const pct = (currentTime / TOP_TRACKS[currentTrackIndex].seconds) * 100;
        document.getElementById("progressFill").style.width = `${pct}%`;
      }
    }
  }, 1000);
  updatePlayerUI();
}

function pauseTrack() {
  isPlaying = false;
  stopSynthChord();
  updatePlayerUI();
}

function togglePlay() {
  if (isPlaying) {
    pauseTrack();
  } else {
    isPlaying = true;
    startSynthChord(TOP_TRACKS[currentTrackIndex]);
    if (!timerInterval) {
      timerInterval = setInterval(() => {
        if (isPlaying) {
          currentTime += 1;
          if (currentTime >= TOP_TRACKS[currentTrackIndex].seconds) nextTrack();
          document.getElementById("playerCurrentTime").textContent = formatTime(currentTime);
          const pct = (currentTime / TOP_TRACKS[currentTrackIndex].seconds) * 100;
          document.getElementById("progressFill").style.width = `${pct}%`;
        }
      }, 1000);
    }
    updatePlayerUI();
  }
}

function nextTrack() {
  loadAndPlayTrack((currentTrackIndex + 1) % TOP_TRACKS.length);
}

function prevTrack() {
  loadAndPlayTrack((currentTrackIndex - 1 + TOP_TRACKS.length) % TOP_TRACKS.length);
}

// Player Controls
document.getElementById("playerPlayBtn").addEventListener("click", togglePlay);
document.getElementById("playerNextBtn").addEventListener("click", nextTrack);
document.getElementById("playerPrevBtn").addEventListener("click", prevTrack);

document.getElementById("volumeSlider").addEventListener("input", (e) => {
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime((e.target.value / 100) * 0.12, audioCtx.currentTime);
  }
});

document.getElementById("progressBar").addEventListener("click", (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  currentTime = Math.floor(pct * TOP_TRACKS[currentTrackIndex].seconds);
  updatePlayerUI();
});

// Mobile menu
menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

// Init
renderCrewTabs();
renderMemberDossier(ATEEZ_MEMBERS[0]);
updatePlayerUI();
