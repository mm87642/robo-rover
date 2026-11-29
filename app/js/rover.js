// =====================================================================
//  rover.js - the messenger.
//  JOB: carry messages to the rover and bring back its answers.
//  This is the ONLY file that knows HOW we talk to the rover (WiFi and
//  web addresses). If we switched to Bluetooth one day, only this file
//  would change.
//
//  The rover understands three addresses:
//    /c?x=F&s=200   do command F at speed 200
//    /ping          "are you there?"   answers {"cm": 57}
//    /scan          sweep the sensor   answers {"points": [[angle, cm], ...]}
// =====================================================================
import { settings } from "./storage.js";
import { emit } from "./events.js";

let distance = null;      // the last distance the rover reported, in cm
let scanning = false;     // true while a slow scan is running

async function ask(path, timeoutMs = 1500) {
  if (!settings.rover) throw new Error("no rover address yet");
  // Never wait forever: give up after timeoutMs.
  const stopper = new AbortController();
  const timer = setTimeout(() => stopper.abort(), timeoutMs);
  try {
    const answer = await fetch(settings.rover + path, { signal: stopper.signal, cache: "no-store" });
    if (!answer.ok) throw new Error("rover said " + answer.status);
    return answer;
  } finally { clearTimeout(timer); }
}

// A lost command is not a disaster: the rover stops by itself (failsafe)
// and the status chip shows the connection is down.
export function send(cmd, speed = 200) {
  return ask(`/c?x=${cmd}&s=${speed}`).catch(() => {});
}

export const getDistance = () => distance;

export async function ping() {
  if (!settings.rover) return emit("status", "off");
  if (scanning) return;
  try {
    distance = (await (await ask("/ping")).json()).cm;
    emit("status", "on");
  } catch (e) { emit("status", "off"); }
}

export async function scanRoom() {
  scanning = true;
  try { return (await (await ask("/scan", 9000)).json()).points; }
  finally { scanning = false; }
}

export function startWatching() {
  ping();
  setInterval(ping, 2000);
}
