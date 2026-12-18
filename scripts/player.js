/* ==============================
   VARIABELEN
============================== */

// Houd bij welk nummer uit de playlist geselecteerd is.
// JavaScript begint met tellen bij 0.
let current_song = 0;

// Haal het audio-element en de bedieningselementen uit de HTML op.
let audio = document.getElementById("audio");
let play_pause_btn = document.getElementById("play");
let audio_slider = document.getElementById("slider");

/* ==============================
   PLAYLIST
============================== */

// Een lijst waarin alle nummers worden opgeslagen.
// Elk nummer heeft een titel, artiest en bestandspad.
let songs = [
  {
    song_name: "Song 1",
    artist: "SoundHelix",
    url: "songs/song1.mp3",
  },
  {
    song_name: "Song 2",
    artist: "SoundHelix",
    url: "songs/song2.mp3",
  },
  {
    song_name: "Song 3",
    artist: "SoundHelix",
    url: "songs/song3.mp3",
  },
];

// Laad het geselecteerde nummer uit de playlist.
function setSong(index) {
  // Onthoud of de muziek al aan het afspelen was.
  // Het uitroepteken betekent 'niet'.
  let wasPlaying = !audio.paused;

  // Verander het audiobestand binnen het bestaande audio element.
  audio.src = songs[index].url;

  // Haal de titel en artiest uit de lijst en toon deze in de HTML.
  document.getElementById("song-name").textContent = songs[index].song_name;
  document.getElementById("artist-name").textContent = songs[index].artist;

  // Speel het nieuwe nummer direct af als de muziek al aanstond.
  // Anders blijft het nummer gepauzeerd.
  if (wasPlaying) {
    audio.play();
  }
}

/* ==============================
   PLAY EN PAUSE
============================== */

// Controleer bij een klik of de muziek gepauzeerd is.
// Hierdoor kan dezelfde knop zowel afspelen als pauzeren.
play_pause_btn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

// Verander het icoontje en toegankelijke label tijdens het afspelen.
audio.addEventListener("play", () => {
  play_pause_btn.innerHTML = '<i class="fas fa-pause" aria-hidden="true"></i>';
  play_pause_btn.setAttribute("aria-label", "Pause");
});

// Verander het icoontje en toegankelijke label bij het pauzeren.
audio.addEventListener("pause", () => {
  play_pause_btn.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';
  play_pause_btn.setAttribute("aria-label", "Play");
});

/* ==============================
   VOLGENDE EN VORIGE NUMMER
============================== */

// Ga naar het volgende nummer.
function nextSong() {
  current_song++;

  // Begin opnieuw bij het eerste nummer
  // wanneer het einde van de playlist is bereikt.
  if (current_song === songs.length) {
    current_song = 0;
  }

  setSong(current_song);
}

// Ga naar het vorige nummer.
function prevSong() {
  current_song--;

  // Ga naar het laatste nummer wanneer de gebruiker
  // vanaf het eerste nummer op previous drukt.
  if (current_song < 0) {
    current_song = songs.length - 1;
  }

  setSong(current_song);
}

// Speel automatisch het volgende nummer
// wanneer het huidige nummer afgelopen is.
audio.addEventListener("ended", () => {
  nextSong();
  audio.play();
});

/* ==============================
   TIJDSAANDUIDING
============================== */

// Zet seconden om naar minuten en seconden.
function convertTime(time) {
  // Rond naar beneden af om hele minuten te krijgen.
  let minutes = Math.floor(time / 60);

  // Bereken hoeveel seconden er overblijven.
  let seconds = Math.floor(time % 60);

  // Zorg met padStart dat beide getallen twee cijfers hebben.
  // Bijvoorbeeld 3 minuten en 5 seconden wordt 03:05.
  return (
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0")
  );
}

// Wacht totdat de informatie over het audiobestand geladen is.
// Toon daarna de totale speelduur van het nummer.
audio.addEventListener("loadedmetadata", () => {
  document.getElementById("duration").textContent = convertTime(audio.duration);
});

/* ==============================
   VOORTGANGSBALK
============================== */

// Werk de verstreken afspeeltijd en de slider bij
// wanneer de afspeelpositie van het nummer verandert.
audio.addEventListener("timeupdate", () => {
  document.getElementById("timeplayed").textContent = convertTime(
    audio.currentTime,
  );

  // Controleer of er een positieve speelduur beschikbaar is
  // om te voorkomen dat we door nul delen.
  if (audio.duration > 0) {
    // Bereken hoeveel procent van het nummer is afgespeeld.
    let progress = (audio.currentTime / audio.duration) * 100;

    // Laat de slider meebewegen met de muziek.
    audio_slider.value = progress;
  }
});

// Verander de afspeelpositie wanneer de gebruiker de slider bedient.
// We gebruiken een range-input zodat de slider ook met het toetsenbord en op een touchscreen bedienbaar is.
audio_slider.addEventListener("input", () => {
  if (audio.duration > 0) {
    // Zet het percentage van de slider terug om naar seconden.
    audio.currentTime = (audio_slider.value / 100) * audio.duration;
  }
});

/* ==============================
   MUZIEKSPELER INITIALISEREN
============================== */

// Laad het eerste nummer wanneer de pagina wordt geopend.
// De muziek begint pas wanneer de gebruiker op play drukt.
setSong(current_song);

// Verberg de standaard audiobediening zodra
// de eigen muziekspeler is geïnitialiseerd.
audio.controls = false;
