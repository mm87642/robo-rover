// =====================================================================
//  main.js - the team captain.
//  JOB: start every module and connect them. No real work happens here.
//
//  Who does what:
//    config.js    your choices (name, command words, personality)
//    events.js    the notice board modules use to share news
//    storage.js   remembers settings          (only file using localStorage)
//    rover.js     talks to the rover          (only file using the rover's addresses)
//    drive.js     buttons, keys, timed moves
//    radar.js     scans and draws
//    talk.js      listening, typing, answering
//    brain.js     the AI                       (only file using Gemini)
//    main.js      settings window, camera, status chip, start-up
// =====================================================================
import { CONFIG } from "../config.js";
import { on } from "./events.js";
import { settings, saveSettings, cleanAddress } from "./storage.js";
import { startWatching, ping, getDistance } from "./rover.js";
import { setupDrive, cancelMoves } from "./drive.js";
import { setupRadar, scan } from "./radar.js";
import { setupTalk } from "./talk.js";

const $ = id => document.getElementById(id);

// ---- status chip (colour AND words, so nobody has to rely on colour)
function showStatus(state) {
  $("status").dataset.state = state;
  $("status-text").textContent = { on: "Connected", off: "Not connected", wait: "Looking for the rover…" }[state];
  const cm = getDistance();
  $("distance").hidden = state !== "on" || cm === null;
  if (cm !== null) $("distance-cm").textContent = cm >= 999 ? "clear" : cm;
}
on("status", showStatus);

// ---- camera: a live picture is just an image that never stops loading
function showCamera() {
  const video = $("cam"), empty = $("cam-empty");
  if (!settings.cam) { video.hidden = true; video.removeAttribute("src"); empty.hidden = false; return; }
  video.onload = () => { video.hidden = false; empty.hidden = true; };
  video.onerror = () => { video.hidden = true; empty.hidden = false; empty.textContent = `Can't reach the camera at ${settings.cam}. Is it switched on and on the same WiFi?`; };
  video.src = /:\d+$/.test(settings.cam) ? settings.cam + "/stream" : settings.cam + ":81/stream";
}

// ---- settings window
const dialog = $("settings");
function openSettings() {
  $("set-rover").value = settings.rover; $("set-cam").value = settings.cam;
  $("set-key").value = settings.key; $("set-model").value = settings.model;
  dialog.showModal();
}
function applySettings() {
  $("welcome").hidden = !!settings.rover;
  showStatus(settings.rover ? "wait" : "off");
  showCamera();
  ping();
}
$("open-settings").addEventListener("click", openSettings);
$("welcome-settings").addEventListener("click", openSettings);
$("cancel-settings").addEventListener("click", () => dialog.close());
$("show-key").addEventListener("click", e => {
  const reveal = $("set-key").type === "password";
  $("set-key").type = reveal ? "text" : "password";
  e.currentTarget.textContent = reveal ? "Hide" : "Show";
  e.currentTarget.setAttribute("aria-pressed", String(reveal));
});
$("settings-form").addEventListener("submit", () => {
  saveSettings({ rover: cleanAddress($("set-rover").value), cam: cleanAddress($("set-cam").value), key: $("set-key").value.trim(), model: $("set-model").value.trim() });
  applySettings();
});

// ---- start-up
$("rover-name").textContent = CONFIG.roverName;
document.title = CONFIG.roverName + " · Mission Control";
setupDrive();
setupRadar();
setupTalk();
$("scan").addEventListener("click", () => { cancelMoves(); scan(); });
applySettings();
startWatching();
