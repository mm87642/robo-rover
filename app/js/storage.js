// =====================================================================
//  storage.js - the notebook.
//  JOB: remember the settings after the browser is closed.
//  This is the ONLY file that touches localStorage.
//
//  WHAT we store: four short pieces of text (addresses, key, model).
//  WHAT we do NOT store: the chat, radar scans or video. Those are big,
//  get old quickly, and are easy to make again.
//  WHEN we save: only when you press Save, not on every key press.
//  WHY the try/catch: storage can be switched off (private windows) or
//  wiped. The app must still work, so every value has a default.
// =====================================================================
import { CONFIG } from "../config.js";

const PREFIX = "mc-";                       // so we never clash with another app
const KEYS = ["rover", "cam", "key", "model"];

function read(name) {
  try { return localStorage.getItem(PREFIX + name) || ""; } catch (e) { return ""; }
}
function write(name, value) {
  try { localStorage.setItem(PREFIX + name, value); } catch (e) { /* not saved: the app still works until it is closed */ }
}

// Tidy what a person typed: "192.168.1.42/" becomes "http://192.168.1.42"
export function cleanAddress(text) {
  text = text.trim().replace(/\/+$/, "");
  return text && !/^https?:\/\//.test(text) ? "http://" + text : text;
}

// The one copy of the settings. Every module reads from here.
export const settings = { rover: read("rover"), cam: read("cam"), key: read("key"), model: read("model") || CONFIG.model };

// Handy for testing: http://localhost:8000/?rover=192.168.1.42
const preset = new URLSearchParams(location.search);
if (preset.get("rover")) settings.rover = cleanAddress(preset.get("rover"));
if (preset.get("cam")) settings.cam = cleanAddress(preset.get("cam"));

export function saveSettings(changes) {
  Object.assign(settings, changes);
  if (!settings.model) settings.model = CONFIG.model;
  for (const name of KEYS) write(name, settings[name]);
}
