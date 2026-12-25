// =========================================
// SWITCHBOARD (change these later when ready)
// =========================================
const USE_LIVE_API = false;
const API_ENDPOINT = ""; // Future Cloudflare Worker URL goes here

// Muse's practice notepad of keyword replies
const KEYWORD_REACTIONS = [
  {
    words: ["thank", "love", "cute"],
    mood: "heart",
    reply: "Aww, thank you! Sending lots of hearts back!"
  },
  {
    words: ["hug", "comfort", "miss", "sad"],
    mood: "hug",
    reply: "Come here, big warm hug!"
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
    reply: "Thank you for telling me, taking a polite bow!"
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

// Little helper to pause for a moment (so Muse's dash GIF can play!)
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Look up a scripted reply from the practice notepad
function getPracticeReply(userMessage) {
  const lower = userMessage.toLowerCase();
  const match = KEYWORD_REACTIONS.find((rule) =>
    rule.words.some((word) => lower.includes(word))
  );

  if (match) {
    return { mood: match.mood, reply: match.reply };
  }

  return {
    mood: "excited",
    reply: `You said: "${userMessage}"`
  };
}

// The waiter: takes your message and brings back { mood, reply }
async function askMuse(userMessage) {
  // Practice mode (free, no live AI needed yet)
  if (!USE_LIVE_API || !API_ENDPOINT) {
    await wait(850);
    return getPracticeReply(userMessage);
  }

  // Live AI mode (ready for your Cloudflare Worker later)
  try {
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage })
    });

    if (!response.ok) {
      throw new Error("Could not reach Muse's brain right now.");
    }

    const data = await response.json();
    return {
      mood: data.mood || "excited",
      reply: data.reply || "I heard you, though my words got shy!"
    };
  } catch (error) {
    console.error("askMuse error:", error);
    return {
      mood: "bow",
      reply: "Oops, I couldn't reach my thoughts right now. Try again in a moment!"
    };
  }
}
