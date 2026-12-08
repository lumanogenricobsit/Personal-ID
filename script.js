
// ==========================================
// PERSONAL ID — MAIN JAVASCRIPT
// ==========================================

// EDIT YOUR PERSONAL INFORMATION HERE
const PERSONAL_INFO = {
  name: "JunnieBoi",
  bio: "Welcome to my Personal ID.",
  location: "Philippines",
  email: "enricolumanog1970@gmail.com",

  social: {
    facebook: "https://www.facebook.com/share/1A27J6NFfK/",
    instagram: "https://www.instagram.com/heyitsjunn?gwpx=bjgzZjVjMWlxNTR1",
    youtube: "https://youtube.com/@enricolumanog?si=N8qMHh11Jn7eqTks",
    threads: "https://www.threads.com/@j.jejuju",
    tiktok: "https://www.tiktok.com/@heyitsjun_23?_r=1&_t=ZS-9C3eGsC26zu",

    twitter: "",
    linkedin: "",
    github: ""
  }
};

// ==========================================
// ELEMENTS
// ==========================================

const menuButton = document.getElementById("menuButton");
const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");

const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const equalizer = document.getElementById("equalizer");
const currentTime = document.getElementById("currentTime");
const progressBar = document.getElementById("progressBar");
const duration = document.getElementById("duration");

const previousButton = document.getElementById("previousButton");
const playButton = document.getElementById("playButton");
const nextButton = document.getElementById("nextButton");
const volumeControl = document.getElementById("volumeControl");
const muteButton = document.getElementById("muteButton");

const audioPlayer = document.getElementById("audioPlayer");

const emailAddress = document.getElementById("emailAddress");
const copyEmailButton = document.getElementById("copyEmailButton");

const qrCodeContainer = document.getElementById("qrCode");
const downloadQRButton = document.getElementById("downloadQRButton");

const yearElement = document.getElementById("currentYear");

// ==========================================
// PERSONAL INFORMATION
// ==========================================

if (profileName) {
  profileName.textContent = PERSONAL_INFO.name;
}

if (emailAddress) {
  emailAddress.textContent = PERSONAL_INFO.email;
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// SOCIAL MEDIA LINKS
// ==========================================

function setupSocialLinks() {
  document.querySelectorAll("[data-social]").forEach((element) => {
    const platform = element.dataset.social;
    const link = PERSONAL_INFO.social[platform];

    if (link) {
      element.href = link;
      element.target = "_blank";
      element.rel = "noopener noreferrer";
      element.removeAttribute("aria-disabled");
    } else {
      element.removeAttribute("href");
      element.setAttribute("aria-disabled", "true");
    }
  });
}

setupSocialLinks();

// ==========================================
// MUSIC PLAYER
// ==========================================

const SONG = {
  title: "Always",
  artist: "Daniel Caesar"
};

if (songTitle) {
  songTitle.textContent = SONG.title;
}

if (songArtist) {
  songArtist.textContent = SONG.artist;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function updatePlayButton(isPlaying) {
  if (playButton) {
    playButton.innerHTML = isPlaying
      ? '<i class="fa-solid fa-pause"></i>'
      : '<i class="fa-solid fa-play"></i>';

    playButton.setAttribute(
      "aria-label",
      isPlaying ? "Pause music" : "Play music"
    );
  }

  if (equalizer) {
    equalizer.classList.toggle("playing", isPlaying);
  }
}

async function toggleMusic() {
  if (!audioPlayer) return;

  if (audioPlayer.paused) {
    try {
      await audioPlayer.play();
    } catch (error) {
      console.error("Music playback failed:", error);
      updatePlayButton(false);
      alert("Music could not be played. Please check the audio file in your music folder.");
    }
  } else {
    audioPlayer.pause();
  }
}

if (playButton) {
  playButton.addEventListener("click", toggleMusic);
}

if (previousButton && audioPlayer) {
  previousButton.addEventListener("click", () => {
    audioPlayer.currentTime = 0;
  });
}

if (nextButton && audioPlayer) {
  nextButton.addEventListener("click", () => {
    audioPlayer.currentTime = 0;
  });
}

if (audioPlayer) {
  audioPlayer.addEventListener("play", () => {
    updatePlayButton(true);
  });

  audioPlayer.addEventListener("pause", () => {
    updatePlayButton(false);
  });

  audioPlayer.addEventListener("ended", () => {
    updatePlayButton(false);
  });

  audioPlayer.addEventListener("loadedmetadata", () => {
    if (duration) {
      duration.textContent = formatTime(audioPlayer.duration);
    }
  });

  audioPlayer.addEventListener("timeupdate", () => {
    if (currentTime) {
      currentTime.textContent = formatTime(audioPlayer.currentTime);
    }

    if (progressBar && Number.isFinite(audioPlayer.duration)) {
      progressBar.value =
        (audioPlayer.currentTime / audioPlayer.duration) * 100;
    }
  });

  audioPlayer.addEventListener("error", () => {
    console.error("Audio file could not be loaded. Check the file path.");
    updatePlayButton(false);
  });
}

// MUSIC PROGRESS
if (progressBar && audioPlayer) {
  progressBar.addEventListener("input", () => {
    if (Number.isFinite(audioPlayer.duration)) {
      audioPlayer.currentTime =
        (Number(progressBar.value) / 100) * audioPlayer.duration;
    }
  });
}

// VOLUME CONTROL
if (volumeControl && audioPlayer) {
  volumeControl.addEventListener("input", () => {
    audioPlayer.volume = Number(volumeControl.value);
    audioPlayer.muted = false;
  });
}

// MUTE CONTROL
if (muteButton && audioPlayer) {
  muteButton.addEventListener("click", () => {
    audioPlayer.muted = !audioPlayer.muted;

    muteButton.innerHTML = audioPlayer.muted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
  });
}

// ==========================================
// COPY EMAIL
// ==========================================

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);

      const originalText = copyEmailButton.innerHTML;

      copyEmailButton.innerHTML =
        '<i class="fa-solid fa-check"></i> Copied!';

      setTimeout(() => {
        copyEmailButton.innerHTML = originalText;
      }, 2000);

    } catch (error) {
      console.error("Could not copy email:", error);
      alert("Unable to copy email. Please copy it manually.");
    }
  });
}

// ==========================================
// QR CODE GENERATOR
// ==========================================

let qrCodeInstance = null;

function generateQRCode() {
  if (!qrCodeContainer) return;

  const currentURL = window.location.href;

  // QR codes should use the published website URL.
  if (
    window.location.protocol === "file:" ||
    currentURL.includes("localhost") ||
    currentURL.includes("127.0.0.1")
  ) {
    qrCodeContainer.innerHTML =
      "<p>Publish your website first to generate your QR code.</p>";

    if (downloadQRButton) {
      downloadQRButton.disabled = true;
    }

    return;
  }

  if (typeof QRCode === "undefined") {
    qrCodeContainer.innerHTML =
      "<p>QR code library could not be loaded.</p>";
    return;
  }

  qrCodeContainer.innerHTML = "";

  qrCodeInstance = new QRCode(qrCodeContainer, {
    text: currentURL,
    width: 200,
    height: 200,
    colorDark: "#070a14",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  if (downloadQRButton) {
    downloadQRButton.disabled = false;
  }
}

if (downloadQRButton) {
  downloadQRButton.addEventListener("click", () => {
    const qrImage = qrCodeContainer?.querySelector("img");
    const qrCanvas = qrCodeContainer?.querySelector("canvas");

    let imageURL = "";

    if (qrImage && qrImage.src) {
      imageURL = qrImage.src;
    } else if (qrCanvas) {
      imageURL = qrCanvas.toDataURL("image/png");
    }

    if (!imageURL) {
      alert("QR code is not ready yet.");
      return;
    }

    const downloadLink = document.createElement("a");
    downloadLink.href = imageURL;
    downloadLink.download = "Personal-ID-QR.png";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
  });
}

generateQRCode();

// ==========================================
// MOBILE MENU
// ==========================================

if (menuButton) {
  menuButton.addEventListener("click", () => {
    const navigation = document.querySelector(
      ".nav-links, .navigation-menu, .nav-menu"
    );

    if (navigation) {
      navigation.classList.toggle("active");

      const isOpen = navigation.classList.contains("active");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    }
  });
}

// ==========================================
// INITIALIZATION
// ==========================================

updatePlayButton(false);

console.log("Personal ID loaded successfully.");
