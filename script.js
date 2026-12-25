const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const museActor = document.getElementById("muse-actor");
const avatarImg = document.getElementById("avatar-img");
const speechBubble = document.getElementById("speech-bubble");

// 1) YOUR GIF CLOSET (in assets/MuseGIF/)
const AVATARS = {
  newspaper: "assets/MuseGIF/newspaper.webp",
  typing: "assets/MuseGIF/typing.webp",
  dash: "assets/MuseGIF/dash.webp",
  excited: "assets/MuseGIF/excited.webp",
  heart: "assets/MuseGIF/heart.webp",
  bow: "assets/MuseGIF/bow.webp",
  idea: "assets/MuseGIF/idea.webp",
  wave: "assets/MuseGIF/wave.webp",
  walk: "assets/MuseGIF/walk.webp",
  tea: "assets/MuseGIF/tea.webp",
  hug: "assets/MuseGIF/hug.webp",
  guide: "assets/MuseGIF/guide.webp",
  pet: "assets/MuseGIF/pet.webp"
};

// 2) STAGE CUE SHEET
const STAGE_MAP = {
  idle: "newspaper",
  typing: "typing",
  sending: "dash",
  replied: "excited",
  walk: "walk"
};

// Quietly preload the rest of Muse's GIFs after the room finishes opening
window.addEventListener("load", () => {
  setTimeout(() => {
    Object.values(AVATARS).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, 1500);
});

let moodTimer;
let bubbleTimer;
let roamTimer;
let currentMood = "";
let currentX = 62; // horizontal % in the open floor area
let isBusy = false;

function setMood(moodName) {
  const key = AVATARS[moodName] ? moodName : STAGE_MAP.idle;
  if (currentMood !== key) {
    avatarImg.src = AVATARS[key];
    currentMood = key;
  }
}

function showSpeech(text, durationMs = 4200) {
  clearTimeout(bubbleTimer);
  speechBubble.textContent = text;
  speechBubble.classList.add("visible");

  if (durationMs > 0) {
    bubbleTimer = setTimeout(() => {
      speechBubble.classList.remove("visible");
    }, durationMs);
  }
}

function moveMuseTo(targetX) {
  const clamped = Math.max(46, Math.min(78, targetX));
  avatarImg.classList.toggle("facing-left", clamped < currentX);
  currentX = clamped;
  museActor.style.left = `${clamped}%`;
}

function startGentleRoaming() {
  clearTimeout(roamTimer);
  roamTimer = setTimeout(() => {
    if (isBusy) {
      startGentleRoaming();
      return;
    }

    // Occasionally stroll across the open floor, otherwise read or sip tea
    const roll = Math.random();
    if (roll < 0.45) {
      const nextX = 48 + Math.random() * 28;
      setMood(STAGE_MAP.walk);
      moveMuseTo(nextX);
      setTimeout(() => {
        if (!isBusy) {
          avatarImg.classList.remove("facing-left");
          setMood(STAGE_MAP.idle);
        }
      }, 2200);
    } else if (roll < 0.7) {
      setMood("tea");
    } else {
      setMood(STAGE_MAP.idle);
    }

    startGentleRoaming();
  }, 6500);
}

// Initial greeting!
setMood(STAGE_MAP.idle);
showSpeech("Welcome to my cozy room!", 4000);
startGentleRoaming();

userInput.addEventListener("input", () => {
  clearTimeout(moodTimer);
  if (userInput.value.trim().length > 0) {
    isBusy = true;
    avatarImg.classList.remove("facing-left");
    setMood(STAGE_MAP.typing);
    moodTimer = setTimeout(() => {
      isBusy = false;
      setMood(STAGE_MAP.idle);
    }, 2500);
  } else {
    isBusy = false;
    setMood(STAGE_MAP.idle);
  }
});

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;

  clearTimeout(moodTimer);
  isBusy = true;
  userInput.value = "";
  avatarImg.classList.remove("facing-left");
  setMood(STAGE_MAP.sending);
  showSpeech("...", 0);

  // Ask our waiter (api.js) for Muse's mood and reply
  const reaction = await askMuse(text);

  setMood(reaction.mood);
  showSpeech(reaction.reply, 4500);

  moodTimer = setTimeout(() => {
    isBusy = false;
    setMood(STAGE_MAP.idle);
  }, 3500);
});
// 4) CLICKABLE ICON BUTTON REACTIONS
const iconButtons = document.querySelectorAll(".icon-btn");

const ICON_REACTIONS = {
  shortcake: {
    mood: "tea",
    reply: "Ooh, strawberry shortcake and tea time! Take a cozy bite."
  },
  gift: {
    mood: "excited",
    reply: "A surprise gift?! That sounds like a good plan!"
  },
  mail: {
    mood: "heart",
    reply: "A sweet little note! I'll keep this letter somewhere safe."
  },
  hourcandle: {
    mood: "hug",
    reply: "💕"
  },
  lightbulb: {
    mood: "idea",
    reply: "What fun idea are we trying next?"
  }
};

iconButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const reaction = ICON_REACTIONS[action];
    if (!reaction) return;

    clearTimeout(moodTimer);
    isBusy = true;
    avatarImg.classList.remove("facing-left");
    setMood(reaction.mood);
    showSpeech(reaction.reply, 4500);

    moodTimer = setTimeout(() => {
      isBusy = false;
      setMood(STAGE_MAP.idle);
    }, 4500);
  });
});

// 5) TAP / CLICK TO PET MUSE
const PET_REPLIES = [
  "Hehe, that feels so cozy!",
  "Aww, gentle headpats! Thank you!",
  "*happy wiggle* Best part of my day!",
  "Warm and comfy, thank you for the pats!"
];

avatarImg.addEventListener("click", () => {
  clearTimeout(moodTimer);
  isBusy = true;
  avatarImg.classList.remove("facing-left");

  const randomReply = PET_REPLIES[Math.floor(Math.random() * PET_REPLIES.length)];
  setMood("pet");
  showSpeech(randomReply, 3800);

  moodTimer = setTimeout(() => {
    isBusy = false;
    setMood(STAGE_MAP.idle);
  }, 3800);
});
// 6) TIME-OF-DAY ROOM GLOW TOGGLE
const moodOverlay = document.getElementById("mood-overlay");
const moodToggle = document.getElementById("mood-toggle");

const TIME_MODES = [
  {
    name: "day",
    label: "☀️ Day",
    className: "",
    reply: "Bright and sunlit again!"
  },
  {
    name: "sunset",
    label: "🌇 Sunset",
    className: "sunset",
    reply: "Ooh, golden hour feels so warm."
  },
  {
    name: "night",
    label: "🌙 Night",
    className: "night",
    reply: "Cozy twilight mode, nice and peaceful."
  }
];

let currentModeIndex = 0;

moodToggle.addEventListener("click", () => {
  currentModeIndex = (currentModeIndex + 1) % TIME_MODES.length;
  const mode = TIME_MODES[currentModeIndex];

  moodOverlay.classList.remove("sunset", "night");
  if (mode.className) {
    moodOverlay.classList.add(mode.className);
  }
  moodToggle.textContent = mode.label;

  if (!isBusy) {
    showSpeech(mode.reply, 3200);
  }
});
