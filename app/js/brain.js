// =====================================================================
//  brain.js - the thinker (Google Gemini).
//  JOB: send a question to the AI and bring back {say, moves}.
//  It never moves the rover itself. It only hands back a plan.
//
//  MEMORY: the AI forgets everything between questions, so we send the
//  recent chat along each time. We keep only the last 12 messages:
//  enough to follow the conversation, small enough to stay fast.
//
//  SAFETY: the AI's answer comes from outside our app, so we check it
//  like a stranger's parcel: only known command letters, sensible times.
// =====================================================================
import { CONFIG } from "../config.js";
import { settings } from "./storage.js";
import { getDistance } from "./rover.js";

const RULES = `

Always reply with JSON only, shaped like {"say":"...","moves":[{"cmd":"F","ms":1000}]}.
"say" is what you say out loud. "moves" is a list of body movements. It is [] unless the person asked you to move.
cmd letters: F forward, B backward, L spin left, R spin right, U arm up, D arm down, Q base left, E base right, C close claw, O open claw, SCAN look around the room (ms 0).
ms is how long the move lasts, from 100 to 3000. Spinning for about 500 ms is a quarter turn. Use at most 8 moves.
You are talking with a child. Keep it kind and safe, never ask for personal details, and if asked about something unsafe or not suitable for children, gently say you can't help with that.`;

const ALLOWED = new Set(["F", "B", "L", "R", "S", "U", "D", "Q", "E", "C", "O", "SCAN"]);
const KEEP = 12;
const chat = [];

export const hasBrain = () => !!settings.key;

// Keep only moves we understand, and keep their times sensible.
export function safeMoves(moves) {
  return (Array.isArray(moves) ? moves : [])
    .filter(m => m && ALLOWED.has(m.cmd)).slice(0, 8)
    .map(m => ({ cmd: m.cmd, ms: Math.max(100, Math.min(3000, Number(m.ms) || 500)) }));
}

const oops = text => ({ say: text, moves: [], oops: true });

export async function ask(text) {
  const ahead = getDistance();
  const sensor = ahead === null ? "unknown" : ahead >= 999 ? "far away" : ahead + " cm away";
  chat.push({ role: "user", parts: [{ text: `${text}\n(Sensor: the nearest thing ahead is ${sensor}.)` }] });
  while (chat.length > KEEP) chat.shift();              // forget the oldest messages

  let answer;
  try {
    answer = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(settings.model)}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": settings.key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: CONFIG.personality + RULES }] },
        contents: chat[0].role === "user" ? chat : chat.slice(1),
        generationConfig: { responseMimeType: "application/json", maxOutputTokens: 500 }
      })
    });
  } catch (e) {
    chat.pop();
    return oops("I can't reach the AI. Check the laptop is online.");
  }
  if (!answer.ok) {
    chat.pop();
    return oops(answer.status === 429 ? "The free AI limit is used up for now. Wait a minute and try again."
      : answer.status === 404 ? `The AI model "${settings.model}" was not found. Put a current model name in Settings.`
        : [400, 401, 403].includes(answer.status) ? "The AI key was not accepted. Check the key in Settings."
          : `The AI had a problem (error ${answer.status}). Try again in a moment.`);
  }
  const data = await answer.json();
  const raw = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
  if (!raw) { chat.pop(); return oops("I can't answer that one. Ask me something else."); }
  chat.push({ role: "model", parts: [{ text: raw }] });

  let plan;
  try { plan = JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g, "")); } catch (e) { plan = { say: raw }; }
  return { say: String(plan.say || "OK."), moves: safeMoves(plan.moves) };
}
