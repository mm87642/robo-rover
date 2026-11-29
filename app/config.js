// =====================================================================
//  Mission Control - YOUR settings.  This is the file to play with!
//  Change something, save, then refresh the app in the browser.
// =====================================================================
export const CONFIG = {
  // The name shown at the top of the app.
  roverName: "Robo Rover",

  // The language you speak to the rover in.  "en-IN" = English (India),
  // "hi-IN" = Hindi, "en-US" = English (US).
  voiceLanguage: "en-IN",

  // Voice and typed commands.  Each row is:
  //   [ words to listen for ,  command letter ,  how long in milliseconds ]
  // Letters: F forward, B back, L left, R right, S stop,
  //          U arm up, D arm down, Q base left, E base right,
  //          C close claw, O open claw, SCAN look around.
  // Rows higher up win, so keep "stop" first.
  phrases: [
    ["stop", "S", 0],
    ["forward", "F", 1200],
    ["go ahead", "F", 1200],
    ["back", "B", 1200],
    ["reverse", "B", 1200],
    ["left", "L", 500],
    ["right", "R", 500],
    ["arm up", "U", 600],
    ["lift", "U", 600],
    ["arm down", "D", 600],
    ["lower", "D", 600],
    ["grab", "C", 600],
    ["let go", "O", 600],
    ["drop", "O", 600],
    ["scan", "SCAN", 0],
    ["look around", "SCAN", 0]
  ],

  // The rover's personality when the AI brain is switched on (project 22).
  // Rewrite this to change how it talks!
  personality: `You are Robo Rover, a small tracked robot with an arm and a claw,
built by a 14-year-old. You are curious, cheerful and a little bit funny.
Answer in one or two short, simple sentences. Explain science ideas the
way a friendly teacher would.`,

  // Which Gemini model to use.  Model names change over time: if the AI
  // stops answering, look up the current free model at aistudio.google.com
  // and type its name in the app's Settings.
  model: "gemini-flash-lite-latest",

  // Radar picture.
  radarMaxCm: 200,     // the outer ring of the radar
  radarFlip: false     // set to true if left and right are swapped
};
