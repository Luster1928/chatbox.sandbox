const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatLog = document.getElementById("chat-log");
const avatar = document.getElementById("avatar");
const avatarFace = avatar.querySelector(".avatar-face");
const avatarStatus = document.getElementById("avatar-status");

let moodTimer;

function setAvatarMood(mood) {
  avatar.classList.remove("is-thinking", "is-talking");
  clearTimeout(moodTimer);

  if (mood === "thinking") {
    avatar.classList.add("is-thinking");
    avatarFace.textContent = "・_・";
    avatarStatus.textContent = "Thinking...";
  } else if (mood === "talking") {
    avatar.classList.add("is-talking");
    avatarFace.textContent = "^▽^";
    avatarStatus.textContent = "Replied!";
    moodTimer = setTimeout(() => setAvatarMood("idle"), 1500);
  } else {
    avatarFace.textContent = "•‿•";
    avatarStatus.textContent = "Ready to chat!";
  }
}

function addMessage(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `message ${sender}`;
  bubble.textContent = text;
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";
  setAvatarMood("thinking");

  setTimeout(() => {
    addMessage(`You said: "${text}"`, "bot");
    setAvatarMood("talking");
  }, 600);
});
