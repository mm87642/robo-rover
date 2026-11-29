// =====================================================================
//  events.js - the notice board.
//  JOB: let modules tell each other news without knowing each other.
//
//  One module pins a note:      emit("status", "on")
//  Any module can read notes:   on("status", state => { ... })
//
//  WHY: if every module called every other module directly, changing
//  one file would break five others. A notice board keeps them apart.
// =====================================================================
const listeners = {};

export function on(name, callback) {
  (listeners[name] = listeners[name] || []).push(callback);
}

export function emit(name, data) {
  for (const callback of listeners[name] || []) callback(data);
}
