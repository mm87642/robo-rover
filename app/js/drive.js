// =====================================================================
//  drive.js - the driver.
//  JOB: turn button presses, key presses and move lists into commands.
//
//  Hold-to-move: while a button is held we repeat its command 5 times a
//  second. If the commands stop arriving, the rover stops by itself.
// =====================================================================
import { send, getDistance } from "./rover.js";
import { scan } from "./radar.js";
import { emit } from "./events.js";

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(done => setTimeout(done, ms));
const speed = () => $("speed").value;

let holdTimer = null, holdKey = null;

function startHold(cmd, button) {
  stopHold(false); cancelMoves();
  holdKey = button; if (button) button.classList.add("down");
  send(cmd, speed());
  holdTimer = setInterval(() => send(cmd, speed()), 200);
}
function stopHold(sendStop = true) {
  if (!holdTimer) return;
  clearInterval(holdTimer); holdTimer = null;
  if (holdKey) holdKey.classList.remove("down");
  holdKey = null;
  if (sendStop) send("S");
}

// ---- timed moves, used by voice commands and the AI:  [{cmd: "F", ms: 1200}, ...]
let moveRun = 0;                       // goes up by one whenever moves are cancelled
export function cancelMoves() { moveRun++; }

export async function runMoves(moves) {
  const mine = ++moveRun;
  for (const move of moves) {
    if (mine !== moveRun) return;                        // someone pressed Stop
    if (move.cmd === "SCAN") { await scan(); continue; }
    if (move.cmd === "S") { send("S"); continue; }
    const ahead = getDistance();
    if (move.cmd === "F" && ahead !== null && ahead < 20) {
      emit("say", { text: "Something is in the way, so I won't drive forward.", oops: true });
      break;
    }
    const end = Date.now() + move.ms;
    while (Date.now() < end && mine === moveRun) { send(move.cmd, speed()); await sleep(200); }
    send("S");
    await sleep(150);
  }
}

export function stopAll() {
  cancelMoves(); stopHold(false); send("S");
  emit("stop");
}

export function setupDrive() {
  document.querySelectorAll(".key[data-cmd]").forEach(key => {
    const cmd = key.dataset.cmd;
    key.addEventListener("pointerdown", e => { key.setPointerCapture(e.pointerId); startHold(cmd, key); });
    for (const ev of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) key.addEventListener(ev, () => { if (holdKey === key) stopHold(); });
    key.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); startHold(cmd, key); } });
    key.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") stopHold(); });
  });
  $("stop").addEventListener("click", stopAll);
  $("speed").addEventListener("input", () => { $("speed-out").textContent = speed(); });

  // Keyboard: arrow keys drive, space bar stops (but not while typing).
  const ARROWS = { ArrowUp: "F", ArrowDown: "B", ArrowLeft: "L", ArrowRight: "R" };
  const typing = e => e.target.closest("input, dialog");
  document.addEventListener("keydown", e => {
    if (typing(e) || e.repeat) return;
    if (ARROWS[e.key]) { e.preventDefault(); startHold(ARROWS[e.key], document.querySelector(`.key[data-cmd="${ARROWS[e.key]}"]`)); }
    else if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); stopAll(); }
  });
  document.addEventListener("keyup", e => { if (ARROWS[e.key] && !typing(e)) stopHold(); });
  window.addEventListener("blur", () => stopHold());      // switched to another window: stop
}
