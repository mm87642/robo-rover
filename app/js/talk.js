// =====================================================================
//  talk.js - the ears and the voice.
//  JOB: listen (microphone or typing), work out what was meant, answer.
//
//  It tries the cheap way first: our own command words from config.js,
//  which need no internet. Only if none match does it ask the AI brain.
// =====================================================================
import { CONFIG } from "../config.js";
import { on } from "./events.js";
import { runMoves, stopAll } from "./drive.js";
import { ask, hasBrain } from "./brain.js";

const $ = id => document.getElementById(id);
const NAMES = { F: "forward", B: "back", L: "left", R: "right", S: "stop", U: "arm up", D: "arm down", Q: "base left", E: "base right", C: "grab", O: "open claw", SCAN: "scan" };
const QUESTION = /\?\s*$|^(what|why|how|who|when|where|which|tell|explain|can you|do you|are you|is |does )/i;

function addLog(who, text, kind) {
  const item = document.createElement("li"); item.className = kind;
  const name = document.createElement("span"); name.className = "who"; name.textContent = who;
  item.append(name, document.createTextNode(text));     // textContent: words are shown as words, never run as code
  const log = $("log");
  log.append(item);
  while (log.children.length > 50) log.firstChild.remove();   // MEMORY: keep the last 50 lines on screen
  $("log-empty").hidden = true;
  log.scrollTop = log.scrollHeight;
}

export function say(text, isOops = false) {
  addLog(isOops ? "Oops" : CONFIG.roverName, text, isOops ? "oops" : "rover");
  if ($("speak").checked && window.speechSynthesis) {
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = CONFIG.voiceLanguage;
    speechSynthesis.cancel(); speechSynthesis.speak(voice);
  }
}

// Find our command words in a sentence, in the order they were said.
export function findCommands(sentence) {
  const lower = sentence.toLowerCase(), found = [];
  for (const [words, cmd, ms] of CONFIG.phrases) {
    // \b means "edge of a word", so "back" does not match inside "backflip".
    const at = lower.search(new RegExp("\\b" + words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b"));
    if (at >= 0 && !found.some(f => f.cmd === cmd)) found.push({ at, cmd, ms });
  }
  return found.sort((a, b) => a.at - b.at);
}

function note(text, isError = false) {
  $("talk-note").className = isError ? "hint error" : "hint";
  $("talk-note").textContent = text;
}

async function heard(text) {
  text = text.trim();
  if (!text) return;
  addLog("You", text, "you");
  const commands = findCommands(text);
  const isQuestion = QUESTION.test(text) && hasBrain();
  if (commands.length && !isQuestion) {
    if (commands.some(c => c.cmd === "S")) { stopAll(); return say("Stopping."); }
    say("OK: " + commands.map(c => NAMES[c.cmd]).join(", then ") + ".");
    return runMoves(commands);
  }
  if (!hasBrain()) return say("I don't know that command yet. Add it to the phrases list in config.js, or add a Gemini key in Settings to give me an AI brain.", true);
  note("Thinking…");
  const plan = await ask(text);
  note("");
  say(plan.say, plan.oops);
  if (plan.moves.length) runMoves(plan.moves);
}

export function setupTalk() {
  on("say", message => say(message.text, message.oops));
  on("stop", () => { if (window.speechSynthesis) speechSynthesis.cancel(); });
  $("talk-form").addEventListener("submit", e => { e.preventDefault(); const text = $("say").value; $("say").value = ""; heard(text); });

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mic = $("mic");
  if (!Recognition) { mic.disabled = true; return note("Voice needs the Chrome or Edge browser. You can still type commands."); }
  if (!window.isSecureContext) { mic.disabled = true; return note("Voice only works when this app is opened at http://localhost:8000 on the laptop. You can still type commands."); }

  let listening = false;
  const show = isOn => { listening = isOn; mic.classList.toggle("listening", isOn); $("mic-text").textContent = isOn ? "Listening… tap to stop" : "Talk"; };
  const ears = new Recognition();
  ears.lang = CONFIG.voiceLanguage; ears.interimResults = false;
  ears.onresult = e => heard(e.results[0][0].transcript);
  ears.onend = () => show(false);
  ears.onerror = e => {
    show(false);
    if (e.error === "not-allowed") note("The microphone is blocked. Click the icon at the left of the address bar and allow the microphone.", true);
    else if (e.error === "no-speech") note("I didn't hear anything. Tap Talk and try again.");
    else if (e.error === "network") note("Voice needs the internet. Check the laptop is online.", true);
  };
  mic.addEventListener("click", () => {
    if (listening) return ears.stop();
    note(""); if (window.speechSynthesis) speechSynthesis.cancel();
    try { ears.start(); show(true); } catch (e) { show(false); }
  });
}
