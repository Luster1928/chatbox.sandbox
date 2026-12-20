const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatLog = document.getElementById("chat-log");
const avatarImg = document.getElementById("avatar-img");
const avatarStatus = document.getElementById("avatar-status");

// 1) YOUR GIF CLOSET (all 8 files in assets/MuseGIF/)
const AVATARS = {
  newspaper: { src: "assets/MuseGIF/newspaper.gif", label: "Reading the news..." },
  typing: { src: "assets/MuseGIF/typing.gif", label: "Listening..." },
  dash: { src: "assets/MuseGIF/dash.gif", label: "On it!" },
  excited: { src: "assets/MuseGIF/excited.gif", label: "Yay!" },
  heart: { src: "assets/MuseGIF/heart.gif", label: "Sending love!" },
  bow: { src: "assets/MuseGIF/bow.gif", label: "With respect!" },
  idea: { src: "assets/MuseGIF/idea.gif", label: "Hmm, good thought!" },
  wave: { src: "assets/MuseGIF/wave.gif", label: "Hi there!" }
};

// 2) STAGE CUE SHEET
const STAGE_MAP = {
  idle: "newspaper", // resting
  typing: "typing",  // while you type
  sending: "dash",   // right after you press Send
  replied: "excited" // default reply mood
};

// 3) KEYWORD REACTIONS
const KEYWORD_REACTIONS = [
  {
    words: ["thank", "love", "cute"],
    mood: "heart",
    reply: "Aww, thank you! Sending lots of hearts back!"
  },
  {
    words: ["wrong", "incorrect", "sorry", "bye"],
    mood: "bow",
    reply: "Thank you for letting me know—taking a polite bow!"
  },
  {
    words: ["idea", "suggestion", "know"],
    mood: "idea",
    reply: "Ooh, let me think about that idea!"
  },
  {
    words: ["hi", "hello", "hey", "good morning"],
    mood: "wave",
    reply: "Hi there! *waves*"
  },
  {
    words: ["run", "hurry", "fast", "dash", "go"],
    mood: "dash",
    reply: "Zooming right over!"
  },
  {
    words: ["code", "work", "type", "laptop", "study"],
    mood: "typing",
    reply: "Tip-tapping away on the laptop!"
  }
];

// Preload all 8 GIFs so switching feels instant
Object.values(AVATARS).forEach(({ src }) => {
  const img = new Image();
  img.src = src;
});

let moodTimer;
let currentMood = "";

function playAvatar(moodName, autoResetMs = 0) {
  clearTimeout(moodTimer);
  const chosenKey = AVATARS[moodName] ? moodName : STAGE_MAP.idle;
  const next = AVATARS[chosenKey];

  if (currentMood !== chosenKey) {
    avatarImg.src = next.src;
    currentMood = chosenKey;
  }
  avatarStatus.textContent = next.label;

  if (autoResetMs > 0) {
    moodTimer = setTimeout(() => playAvatar(STAGE_MAP.idle), autoResetMs);
  }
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

function addMessage(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `message ${sender}`;
  bubble.textContent = text;
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
}

// Start with idle pose (newspaper)
playAvatar(STAGE_MAP.idle);

userInput.addEventListener("input", () => {
  if (userInput.value.trim().length > 0) {
    playAvatar(STAGE_MAP.typing, 2000);
  } else {
    playAvatar(STAGE_MAP.idle);
  }
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";
  playAvatar(STAGE_MAP.sending);

  const reaction = findReaction(text);
  setTimeout(() => {
    addMessage(reaction.reply, "bot");
    playAvatar(reaction.mood, 2500);
  }, 900);
});
