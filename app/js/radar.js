// =====================================================================
//  radar.js - the map maker.
//  JOB: ask for a scan and draw it.
//
//  MEMORY: we keep only the newest scan (about 15 pairs of numbers).
//  Old scans are thrown away, because a new one takes 3 seconds to make.
// =====================================================================
import { CONFIG } from "../config.js";
import { settings } from "./storage.js";
import { scanRoom } from "./rover.js";

const $ = id => document.getElementById(id);
let lastScan = [];

function draw(points) {
  const canvas = $("radar"), ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.documentElement), colour = name => css.getPropertyValue(name).trim();
  const W = canvas.width, H = canvas.height, cx = W / 2, cy = H - 24, R = Math.min(cx - 20, cy - 16), max = CONFIG.radarMaxCm;
  // Turn an angle and a distance into a spot on the picture.
  const spot = (deg, cm) => {
    const a = deg * Math.PI / 180, r = Math.min(cm, max) / max * R;
    return [cx + r * Math.cos(a) * (CONFIG.radarFlip ? -1 : 1), cy - r * Math.sin(a)];
  };
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = colour("--screen-line"); ctx.fillStyle = colour("--screen-ink"); ctx.lineWidth = 1.5;
  ctx.font = "14px ui-monospace, Menlo, monospace"; ctx.textAlign = "center";
  for (let cm = 50; cm <= max; cm += 50) {                         // distance rings
    ctx.beginPath(); ctx.arc(cx, cy, cm / max * R, Math.PI, 0); ctx.stroke();
    ctx.fillText(cm + " cm", cx, cy - cm / max * R - 5);
  }
  for (const deg of [0, 45, 90, 135, 180]) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...spot(deg, max)); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(cx - 12, cy + 14); ctx.lineTo(cx, cy - 10); ctx.lineTo(cx + 12, cy + 14); ctx.closePath(); ctx.fill();   // the rover

  ctx.strokeStyle = ctx.fillStyle = colour("--blip"); ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach(([deg, cm], i) => {                               // join neighbours that both hit something
    if (cm >= max) return;
    const before = points[i - 1];
    if (before && before[1] < max) ctx.lineTo(...spot(deg, cm)); else ctx.moveTo(...spot(deg, cm));
  });
  ctx.stroke();
  for (const [deg, cm] of points) if (cm < max) { ctx.beginPath(); ctx.arc(...spot(deg, cm), 5, 0, 2 * Math.PI); ctx.fill(); }
}

// The same news in words, for people who can't see the picture.
function describe(points) {
  const hits = points.filter(([, cm]) => cm < CONFIG.radarMaxCm);
  if (!hits.length) return `Nothing closer than ${CONFIG.radarMaxCm} cm.`;
  const [deg, cm] = hits.reduce((a, b) => (b[1] < a[1] ? b : a));
  const leftSide = CONFIG.radarFlip ? deg < 70 : deg > 110, rightSide = CONFIG.radarFlip ? deg > 110 : deg < 70;
  return `The nearest thing is ${cm} cm away, ${leftSide ? "on the left" : rightSide ? "on the right" : "straight ahead"}.`;
}

export async function scan() {
  const note = $("radar-note");
  note.className = "hint"; note.textContent = "Scanning…";
  $("scan").disabled = true;
  try {
    lastScan = await scanRoom();
    $("radar-empty").hidden = true;
    draw(lastScan);
    note.textContent = describe(lastScan);
  } catch (e) {
    note.className = "hint error";
    note.textContent = settings.rover ? "The rover did not answer. Check it is switched on and that the address in Settings is right." : "Add the rover's address in Settings first.";
  } finally { $("scan").disabled = false; }
  return lastScan;
}

export function setupRadar() { draw([]); }
