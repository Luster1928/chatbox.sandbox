const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const museActor = document.getElementById("muse-actor");
const avatarImg = document.getElementById("avatar-img");
const speechBubble = document.getElementById("speech-bubble");

// 1) YOUR GIF CLOSET (in assets/MuseGIF/)
const AVATARS = {
  newspaper: "assets/MuseGIF/newspaper.gif",
  typing: "assets/MuseGIF/typing.gif",
  dash: "assets/MuseGIF/dash.gif",
  excited: "assets/MuseGIF/excited.gif",
  heart: "assets/MuseGIF/heart.gif",
  bow: "assets/MuseGIF/bow.gif",
  idea: "assets/MuseGIF/idea.gif",
  wave: "assets/MuseGIF/wave.gif",
  walk: "assets/MuseGIF/walk.gif",
  tea: "assets/MuseGIF/tea.gif",
  hug: "assets/MuseGIF/hug.gif",
  guide: "assets/MuseGIF/guide.gif"
};

// 2) STAGE CUE SHEET
const STAGE_MAP = {
  idle: "newspaper",
  typing: "typing",
  sending: "dash",
  replied: "excited",
  walk: "walk"
};

// 3) KEYWORD REACTIONS
const KEYWORD_REACTIONS = [
  {
    words: ["thank", "love", "cute"],
    mood: "heart",
    reply: "Aww, thank you! Sending lots of hearts back!"
  },
  {
    words: ["hug", "comfort", "miss", "sad"],
    mood: "hug",
    reply: "Come here—big warm hug!"
  },
  {
    words: ["tea", "coffee", "drink", "break", "snack", "relax"],
    mood: "tea",
    reply: "Let's take a cozy tea break together."
  },
  {
    words: ["help", "guide", "show", "how", "tour"],
    mood: "guide",
    reply: "Right this way! Tell me anything and I'll react."
  },
  {
    words: ["wrong", "incorrect", "sorry", "bye"],
    mood: "bow",
    reply: "Thank you for telling me—taking a polite bow!"
  },
  {
    words: ["idea", "suggestion", "know"],
    mood: "idea",
    reply: "Ooh, let me think about that idea!"
  },
  {
    words: ["hi", "hello", "hey", "good morning"],
    mood: "wave",
    reply: "Hi there! Welcome to my room!"
  },
  {
    words: ["run", "hurry", "fast", "dash", "walk"],
    mood: "dash",
    reply: "Zooming across the room!"
  }
];

// Preload all GIFs so mood switches feel instant
Object.values(AVATARS).forEach((src) => {
  const img = new Image();
  img.src = src;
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

function findReaction(text) {
  const lower = text.toLowerCase();
  const match = KEYWORD_REACTIONS.find((rule) =>
    rule.words.some((word) => lower.includes(word))
  );
  if (match) return match;

  return {
    mood: STAGE_MAP.replied,
    reply: `You said: "${text}"`
  };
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

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;

  clearTimeout(moodTimer);
  isBusy = true;
  userInput.value = "";
  avatarImg.classList.remove("facing-left");
  setMood(STAGE_MAP.sending);
  showSpeech("...", 0);

  const reaction = findReaction(text);
  setTimeout(() => {
    setMood(reaction.mood);
    showSpeech(reaction.reply, 4500);

    moodTimer = setTimeout(() => {
      isBusy = false;
      setMood(STAGE_MAP.idle);
    }, 3500);
  }, 850);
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
    reply: "A surprise gift?! Thank you, I'm so excited to open it!"
  },
  mail: {
    mood: "heart",
    reply: "A sweet little note! I'll keep this letter somewhere safe."
  },
  hourcandle: {
    mood: "hug",
    reply: "Let's pause for a quiet, glowing break together. Big hug!"
  },
  lightbulb: {
    mood: "idea",
    reply: "Ooh, a spark of inspiration! What fun idea are we trying next?"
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

