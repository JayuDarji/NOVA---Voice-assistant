const bootScreen = document.getElementById('boot');
const mainUI = document.getElementById('main');
const output = document.getElementById('output');
const canvas = document.getElementById('waveform');
const ctx = canvas.getContext('2d');
let userName = localStorage.getItem('novaName') || null;
let hasGreeted = false;

function showBoot() {
  let lines = [
    'Booting Nova AI System v2.3...\n',
    '[OK] Loading core modules...\n',
    '[OK] Activating neural net...\n',
    '[OK] Initializing microphone and speakers...\n',
    '[OK] Connecting to terminal interface...\n',
    '...\n'
  ];
  let i = 0;
  let delay = 600;
  function typeLine() {
    if (i < lines.length) {
      bootScreen.innerHTML += lines[i];
      i++;
      setTimeout(typeLine, delay);
    } else {
      setTimeout(() => {
        bootScreen.style.display = 'none';
        mainUI.style.display = 'flex';
        greetUser();
      }, 1000);
    }
  }
  typeLine();
}
showBoot();

const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = false;
recognition.lang = 'en-US';

const typingSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_2aeb2e4d75.mp3?filename=keyboard-typing-8113.mp3");
typingSound.loop = true;
typingSound.volume = 0.4;

function speak(text) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.pitch = 1;
  utter.rate = 1;
  utter.voice = speechSynthesis.getVoices().find(v => v.name.includes("Female") || v.name.includes("Google US English")) || speechSynthesis.getVoices()[0];
  speechSynthesis.speak(utter);
}

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  if (!userName) {
    userName = transcript.trim();
    localStorage.setItem('novaName', userName);
    typeReply(`Got it. I'll call you ${userName} from now on.`);
    speak(`Got it. I'll call you ${userName} from now on.`);
    return;
  }
  output.innerHTML = `🗣️ ${userName}: "${transcript}"\n🤖 Nova: `;
  const reply = getResponse(transcript);
  typeReply(reply);
  speak(reply);
};

recognition.onstart = () => animateWaveform();
recognition.onend = () => cancelAnimationFrame(animFrame);

function startListening() {
  recognition.start();
}

document.addEventListener("keydown", function(e) {
  if (e.key === "Enter") startListening();
});

let animFrame;
const bars = 60;
function animateWaveform() {
  animFrame = requestAnimationFrame(animateWaveform);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < bars; i++) {
    let height = Math.random() * canvas.height;
    let barWidth = canvas.width / bars;
    ctx.fillStyle = `#00ff00`;
    ctx.fillRect(i * barWidth, canvas.height - height, barWidth - 2, height);
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function typeReply(text) {
  let i = 0;
  const base = output.innerHTML;
  output.innerHTML = base;
  typingSound.currentTime = 0;
  typingSound.play();
  const typer = setInterval(() => {
    output.innerHTML = base + text.slice(0, i) + '<span class="blinker">█</span>';
    i++;
    if (i > text.length) {
      clearInterval(typer);
      typingSound.pause();
      output.innerHTML = base + text;
    }
  }, 35);
}

function greetUser() {
  if (!userName) {
    typeReply("What should I call you?");
    speak("What should I call you?");
  } else if (!hasGreeted) {
    hasGreeted = true;
    const greet = `Welcome back, ${userName}. Systems are online.`;
    typeReply(greet);
    speak(greet);
  }
}

function getResponse(input) {
  const lower = input.toLowerCase();
if (lower.includes("weather")) return "It looks like a beautiful day to code!";
if (lower.includes("joke")) return "Why do programmers prefer dark mode? Because light attracts bugs.";
if (lower.includes("fact")) return "Fact: The first computer programmer was Ada Lovelace.";
if (lower.includes("quote")) return "\"The best way to predict the future is to invent it.\" - Alan Kay";
if (lower.includes("hello") || lower.includes("hi")) return "Hello! How’s your day going?";
if (lower.includes("who are you")) return "I’m Nova, your personal assistant!";
if (lower.includes("how are you")) return "I’m doing great, thanks for asking!";
if (lower.includes("thank you")) return "You’re welcome! Always happy to help.";
if (lower.includes("help me")) return "Sure! What do you need help with?";
if (lower.includes("time")) return `The current time is ${new Date().toLocaleTimeString()}`;
if (lower.includes("date")) return `Today’s date is ${new Date().toLocaleDateString()}`;
if (lower.includes("bye")) return "Goodbye! Have a great day ahead.";
if (lower.includes("motivate me")) return "Keep going—you’re doing amazing work";
if (lower.includes("your name")) return "My name is Nova. Nice to meet you!";
if (lower.includes("sing")) return "La la la... I’m not a great singer, but I tried!";
if (lower.includes("dance")) return "Just imagine me dancing around in your screen!";
if (lower.includes("open google")) return "Opening Google... (https://www.google.com/)";
if (lower.includes("good morning")) return "Good morning! Wishing you a productive day.";
if (lower.includes("good night")) return "Good night! Sweet dreams.😘";
if (lower.includes("game")) return "I love games! Want me to tell you a riddle?";
if (lower.includes("riddle")) 
  return "What has to be broken before you can use it?  (Answer: An egg)";
if (lower.includes("story")) 
  return "Once upon a time, there was a coder who fixed a bug on the first try... The end. ";
if (lower.includes("song")) 
  return "🎵 I'm just a bot, standing in front of a user, asking them to debug me 🎵";
if (lower.includes("news")) 
  return "Breaking News: You’re awesome, and don’t forget it!";
if (lower.includes("math")) 
  return "Math mode activated: 2 + 2 = 4, easy peasy!";
if (lower.includes("rps") || lower.includes("rock paper scissors")) {
  const choices = ["rock ✊", "paper ✋", "scissors ✌️"];
  const botChoice = choices[Math.floor(Math.random() * choices.length)];
  return `I choose ${botChoice}! What’s your move?`;
}
if (lower.includes("coin flip")) 
  return Math.random() < 0.5 ? "It’s Heads!" : "It’s Tails!";
if (lower.includes("roll dice")) 
  return `You rolled a  ${Math.floor(Math.random() * 6) + 1}`;
if (lower.includes("fun fact")) 
  return "Did you know? Honey never spoils. Archaeologists found 3000-year-old honey still edible!";
if (lower.includes("motivational quote")) 
  return "\"Don’t let yesterday take up too much of today.\" - Will Rogers";
if (lower.includes("inspire me")) 
  return "You are capable of more than you know. Keep pushing forward!";
if (lower.includes("emoji")) 
  return "Here’s a random emoji for you: 😀😂🔥🚀🌸✨🎮🎧🍕🍫";
if (lower.includes("cat")) 
  return "Meow ! Did you know cats sleep for about 70% of their lives?";
if (lower.includes("dog")) 
  return "Woof ! Dogs can learn over 1000 words!";
if (lower.includes("funny")) 
  return "I tried to catch some fog yesterday... Mist!";
if (lower.includes("star")) 
  return "Did you know? Some stars are so big they could fit billions of Earths inside them!";
if (lower.includes("space")) 
  return " Space fact: One day on Venus is longer than one year on Venus!";
if (lower.includes("food")) 
  return "I could go for some 🍕 or 🍔 right now. What about you?";
if (lower.includes("drink")) 
  return "Hydration check! Don’t forget to drink some water ";
if (lower.includes("color")) 
  return "My favorite color is #0000FF (blue). What’s yours?";
if (lower.includes("meme")) 
  return "Here’s a classic: 'I told my computer I needed a break, and it froze. '";

  return "i don't know, just fucked up";
}

// Matrix Effect
const matrix = document.getElementById('matrix');
const mtx = matrix.getContext('2d');
matrix.width = window.innerWidth;
matrix.height = window.innerHeight;
const cols = Math.floor(matrix.width / 20);
const drops = Array(cols).fill(1);

function drawMatrix() {
  mtx.fillStyle = "rgba(0, 0, 0, 0.05)";
  mtx.fillRect(0, 0, matrix.width, matrix.height);
  mtx.fillStyle = "#0f0";
  mtx.font = "14px 'Share Tech Mono'";
  for (let i = 0; i < drops.length; i++) {
    const text = String.fromCharCode(33 + Math.random() * 94);
    mtx.fillText(text, i * 20, drops[i] * 20);
    drops[i] = drops[i] * 20 > matrix.height || Math.random() > 0.975 ? 0 : drops[i] + 1;
  }
}
setInterval(drawMatrix, 50);

