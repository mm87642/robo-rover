// =====================================================================
//  Robo Rover tutorial - CODE EXPLAINER
//  Turns each line of a sketch into a friendly, teacher-style meaning.
//    explainFile(code) -> one explanation per line
//    quizFile(code)    -> for some lines, a "guess first" question:
//                         { kind, q, hint, options: [..], answer: index }
//  To teach it a new command, add a line to METHODS, STMT or QUIZ below.
// =====================================================================
const FALLBACK = "This line is a team player: it only makes sense with its neighbours. Tap the lines just above and below it.";

function splitComment(line) {
  let q = false;
  for (let i = 0; i < line.length - 1; i++) {
    if (line[i] === '"' && line[i - 1] !== "\\") q = !q;
    if (!q && line[i] === "/" && line[i + 1] === "/") return [line.slice(0, i), line.slice(i)];
  }
  return [line, ""];
}
// s[open] is "(" : returns [what is inside the brackets, what comes after]
function parenSplit(s, open) {
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === "(") d++;
    else if (s[i] === ")" && --d === 0) return [s.slice(open + 1, i), s.slice(i + 1).trim()];
  }
  return [s.slice(open + 1), ""];
}
const isNum = s => /^-?\d+$/.test(s);
const isText = a => /^".*"$/.test(a);
const secs = ms => (ms / 1000) + (ms === "1000" ? " second" : " seconds");
// how to talk about the thing inside the brackets
const show = a => isText(a) ? a : /, HEX$/.test(a) ? `whatever is in ${a.replace(/, HEX$/, "")} (written in HEX)` : `whatever is in ${a}`;

const LIBS = {
  "Wire.h": "the I2C library. It lets the board chat with parts over just two wires, SDA and SCL",
  "Adafruit_GFX.h": "a drawing kit: text, lines and boxes",
  "Adafruit_SSD1306.h": "the library that already knows how our OLED screen works",
  "SPI.h": "the SPI library, the 4-wire language our RFID reader speaks",
  "MFRC522.h": "the RFID reader's library",
  "Keypad.h": "the library that works out which keypad button you pressed",
  "Servo.h": "the library that turns servo motors to an angle",
  "RoverKit.h": "our own rover helper. It remembers every pin, so we can just say rover.tracks.forward()",
  "WiFiS3.h": "the WiFi library for the UNO R4 WiFi",
  "VL53L0X.h": "the laser distance sensor's library",
  "wifi_secrets.h": "your own tab with the WiFi name and password",
  "ArduinoGraphics.h": "a library for drawing letters",
  "Arduino_LED_Matrix.h": "the library for the little LED matrix on the board"
};
const OBJ = {
  Adafruit_SSD1306: "Meet \"display\", our helper for the OLED screen. The 128 and 64 tell it the screen is 128 dots wide and 64 dots tall.",
  MFRC522: "Meet \"rfid\", our helper for the card reader. We tell it which two pins the reader is plugged into.",
  Servo: "our helper for a servo motor. From now on we give it orders by name.",
  Rover: "Meet \"rover\", our helper for the whole robot. Every rover command starts with its name, like rover.tracks.forward().",
  ArduinoLEDMatrix: "Meet \"matrix\", our helper for the LED matrix on the board.",
  WiFiServer: "This builds a tiny web server inside the rover. The 80 is its door number. Web pages always knock on door 80.",
  WiFiClient: "Did somebody just knock? If yes, \"client\" is our phone line to them.",
  Keypad: "Meet \"keypad\", our helper for the buttons. We hand it the key map and the pins.",
  VL53L0X: "Meet \"laser\", our helper for the laser distance sensor."
};
const TYPES = {
  int: "a whole number, like 7 or -20", long: "a big whole number", "unsigned long": "a really big whole number (no minus numbers)", "unsigned int": "a whole number (no minus numbers)",
  bool: "only true or false", char: "one letter", byte: "a small number from 0 to 255", uint8_t: "a small number from 0 to 255", String: "words", float: "a number with a decimal point, like 3.14"
};
const ARM = { base: "base motor (it swings the whole arm round)", boom: "boom motor (it lifts the arm)", grip: "claw motor" };

// object.method(...) commands
const METHODS = {
  "matrix.begin": () => "Wake up, LED matrix!",
  "matrix.beginDraw": () => "Get a fresh sheet ready. We're about to draw on the LED matrix.",
  "matrix.stroke": () => "Pick the pen colour. There's only one choice here: LED on.",
  "matrix.textScrollSpeed": a => `How fast should the words slide? One step every ${a} milliseconds. Try a smaller number and watch them race.`,
  "matrix.textFont": () => "Choose the letter size: 5 dots wide, 7 dots tall. Tiny, but readable.",
  "matrix.beginText": () => "Put the pen at the left edge, ready to write.",
  "matrix.println": a => `Write ${show(a)} on the matrix.`,
  "matrix.endText": () => "Done writing. Now slide the words to the left, like a news ticker.",
  "matrix.endDraw": () => "Show it! The picture goes onto the real LEDs now.",
  "matrix.renderBitmap": a => `Light up the picture stored in ${a.split(",")[0]}. It is 8 rows of 12 LEDs.`,
  "display.begin": () => "Knock knock, screen, are you there? 0x3C is the screen's address, like a house number.",
  "display.clearDisplay": () => "Wipe the sketch pad clean. (You won't see it happen yet. Nothing shows until display.display().)",
  "display.setTextColor": () => "Write with white dots.",
  "display.setTextSize": a => `Letter size ${a}. Size 1 is tiny, 2 is double, 3 is huge.`,
  "display.setCursor": a => `Move the pen to (${a}). First number: dots from the left. Second: dots from the top.`,
  "display.println": a => `Write ${show(a)} on the sketch pad, then drop down to the next line.`,
  "display.print": a => `Write ${show(a)} on the sketch pad and stay on the same line.`,
  "display.fillRect": () => "Draw a filled box. The numbers mean: how far across, how far down, how wide, how tall.",
  "display.display": () => "Ta-da! Everything we drew on the sketch pad now appears on the real screen.",
  "SPI.begin": () => "Start speaking SPI, the RFID reader's language.",
  "rfid.PCD_Init": () => "Wake up, card reader!",
  "rfid.PICC_HaltA": () => "Tell the card: thanks, got it, you can be quiet now. Otherwise we'd read the same card a hundred times.",
  "latch.attach": a => `Tell the servo helper where the servo is plugged in: pin ${a}.`,
  "latch.write": a => `Turn the servo to ${a}. Servos go to an exact angle and hold it, like the hand of a clock.`,
  "server.begin": () => "Open the doors! The rover's little web server is ready for visitors.",
  "scanner.attach": () => "Tell the servo helper where the scanner servo is plugged in (pin D0).",
  "scanner.write": a => a === "90" ? "Scanner, face forward! 90 degrees is straight ahead." : `Turn the scanner to ${a} degrees.`,
  "Wire.begin": () => "Start speaking I2C, the two-wire language the laser sensor uses.",
  "laser.setTimeout": a => `If the laser hasn't answered after ${a} milliseconds, stop waiting.`,
  "sendHeader": () => "Use our own sendHeader() command. It sends the \"envelope\" that goes round every answer.",
  "reply": () => "Use our own reply() command: envelope first, then the answer inside.",
  "sendScan": () => "Use our own sendScan() command: sweep the sensor and send each measurement as we go.",
  "client.print": a => a === "PAGE" ? "Send the whole web page to the phone. Here it comes!" : /text\/html/.test(a) ? "Tell the phone: all good, a web page is on its way." : /HTTP|Access-Control/.test(a) ? "Send the envelope. It says \"that worked\" and \"yes, our app may read this\"." : isText(a) ? `Send ${a} to the app.` : `Send whatever is in ${a} to the app.`,
  "client.setTimeout": a => `Be patient with the phone, but only for ${a} milliseconds.`,
  "client.stop": () => "Hang up. This little chat with the phone is over.",
  "client.read": () => "Take the next letter the phone sent.",
  "rover.begin": () => "Rover, get ready! This sets up every motor pin and sensor pin in one go.",
  "rover.stopEverything": () => "Everything stop! Both tracks and every arm motor.",
  "rover.tracks.forward": a => `Both tracks forward at speed ${a}. Speed runs from 0 (parked) to 255 (flat out).`,
  "rover.tracks.backward": a => `Both tracks backwards at speed ${a}.`,
  "rover.tracks.spinLeft": a => `Spin left on the spot at speed ${a}. The trick: left track goes backwards while the right track goes forwards.`,
  "rover.tracks.spinRight": a => `Spin right on the spot at speed ${a}. Left track forwards, right track backwards.`,
  "rover.tracks.drive": a => `Drive each track on its own (${a}): left speed first, then right. Different speeds make a curve, and a minus speed means backwards.`,
  "rover.tracks.stop": () => "Tracks, stop.",
  "rover.tracks.left.setReversed": () => "Left track going the wrong way? This flips it in the code. No screwdriver needed.",
  "rover.tracks.right.setReversed": () => "Right track going the wrong way? This flips it in the code. No screwdriver needed."
};
for (const [k, name] of Object.entries(ARM)) {
  METHODS[`rover.arm.${k}.run`] = a => `Start the ${name}, ${a.startsWith("-") ? "the other way round" : "one way"}. Careful: it keeps going until somebody says stop.`;
  METHODS[`rover.arm.${k}.stop`] = () => `Stop the ${name}.`;
  METHODS[`rover.arm.${k}.pulse`] = a => `Nudge the ${name} ${a.startsWith("-") ? "the other way" : "one way"}: run it for ${a.split(",")[1].trim()} milliseconds, then stop. Small nudges give us control.`;
  METHODS[`rover.arm.${k}.setReversed`] = () => `Is the ${name} going the wrong way? This flips it in the code.`;
}

// whole statements
const STMT = [
  [/^Serial\.begin\((\d+)\);$/, m => `Open the chat between the board and your laptop, through the USB cable. ${m[1]} is the chat speed (called baud). That's why you pick ${m[1]} in the Serial Monitor: both sides must talk at the same speed.`],
  [/^Serial1\.begin\((\d+)\);$/, m => `Open a second chat line, on pins D0 and D1. This one is for the Bluetooth module, and it talks at ${m[1]} baud.`],
  [/^Serial\.println\(\);$/, () => "Press Enter in the Serial Monitor, so the next message starts on a new line."],
  [/^Serial\.println\((.*)\);$/, m => isText(m[1]) ? `The board says ${m[1]} to your laptop. Look for it in the Serial Monitor. (println means: print it, then press Enter.)` : `The board tells your laptop ${show(m[1])}, then presses Enter. You'll see a number or word appear in the Serial Monitor.`],
  [/^Serial\.print\((.*)\);$/, m => `The board tells your laptop ${show(m[1])}. No Enter this time, so the next message lands on the same line.`],
  [/^delay\((.+)\);$/, m => isNum(m[1]) ? `Wait ${secs(m[1])}. The number is in milliseconds, and 1000 of those make one second. The board just stands still and counts.` : `Wait for ${m[1]} milliseconds. (1000 milliseconds = 1 second.)`],
  [/^delayMicroseconds\((.+)\);$/, m => `Wait ${m[1]} microseconds. That's ${m[1]} millionths of a second, much faster than a blink.`],
  [/^pinMode\((.+), OUTPUT\);$/, m => `Pin ${m[1]} will be a mouth: the board uses it to send signals out.`],
  [/^pinMode\((.+), INPUT\);$/, m => `Pin ${m[1]} will be an ear: the board uses it to listen.`],
  [/^digitalWrite\((.+), HIGH\);$/, m => `Switch pin ${m[1]} ON, like flipping a light switch. HIGH means 5 volts.`],
  [/^digitalWrite\((.+), LOW\);$/, m => `Switch pin ${m[1]} OFF. LOW means 0 volts.`],
  [/^randomSeed\(/, () => "Shuffle the dice! Without this, the rover would make the same \"random\" turns every time. The shuffle uses electrical fuzz from an empty pin."],
  [/^beep\((.+),\s*(.+)\);$/, m => `Use our own beep() command: ${m[1]} beep${m[1] === "1" ? "" : "s"}, each lasting ${m[2]} milliseconds.`],
  [/^step\((.*)\);$/, () => "Use our own step() command: say what should be happening, wait 1.5 seconds, then stop the tracks."],
  [/^handle\((.*)\);$/, () => "Hand the letter to our own handle() command. It decides what the rover should do."],
  [/^break;$/, () => "Done with this case. Jump out of the switch."],
  [/^return;$/, () => "Nothing more to do here. Go back to where we came from."],
  [/^return (.+);$/, m => `Here's the answer: ${m[1]}. Hand it back to whoever asked, and finish.`],
  [/^uint8_t emptyFrame.*;$/, () => "An empty picture called emptyFrame: every LED off. We use it to make the warning blink."],
  [/^const \w+ (\w+ = [^,;]+(?:, \w+ = [^,;]+)+);$/, m => `Name tags for numbers: ${m[1]}. Names are easier to read than bare numbers, and const promises they never change.`],
  [/^(const )?(unsigned long|unsigned int|int|long|bool|char|byte|uint8_t|String|float) (\w+)((?:\[[^\]]*\])*)\s*=\s*(.*);$/, m =>
    m[5].startsWith("{") ? `A list called ${m[3]}. Inside it: ${m[5].slice(1, -1)}.`
      : m[1] ? `From now on, ${m[3]} means ${m[5]}. A name is easier to read than a bare value. Want to change it? Change it here, once. (const = it stays the same while the program runs.)`
        : `A new box (a variable) called ${m[3]}. We put ${m[5]} in it so we can use it later. A "${m[2]}" box holds ${TYPES[m[2]]}.`],
  [/^(unsigned long|int|long|bool|char|String) (\w+);$/, m => `An empty box (a variable) called ${m[2]}. It will hold ${TYPES[m[1]]}.`],
  [/^([A-Z]\w+) (\w+)(?:\(.*\)| = .*)?;$/, m => m[1] === "Servo" ? `Meet "${m[2]}", ${OBJ.Servo}` : OBJ[m[1]] || `Meet "${m[2]}", a helper we'll give orders to.`],
  [/^(\w+) \+= (.*);$/, m => `Stick ${m[2]} onto the end of ${m[1]}. Like adding one more bead to a string.`],
  [/^(\w+) = (.*);$/, m => `Empty the box called ${m[1]} and put ${m[2]} in it.`],
  [/^([\w.]+)\((.*)\);$/, m => METHODS[m[1]] ? METHODS[m[1]](m[2]) : `Run the command ${m[1]}().`]
];

// extra hints added when a line uses one of these
const NOTES = [
  [/\bmillis\(\)/, "(millis() is the board's stopwatch: milliseconds since it switched on.)"],
  [/\bpulseIn\(/, "(pulseIn() is a stopwatch for a pin: how long did it stay ON? That's our echo time.)"],
  [/\bmap\(/, "(map() stretches a number from one range to another, like turning marks out of 50 into marks out of 100.)"],
  [/\bconstrain\(/, "(constrain() keeps a number inside limits, like bumpers in a bowling lane.)"],
  [/\brandom\(/, "(random() rolls a dice.)"],
  [/\bdigitalRead\(/, "(digitalRead() asks a pin: are you ON or OFF?)"],
  [/Serial1?\.available\(\)/, "(available() asks: any new letters in the mailbox?)"],
  [/Serial1?\.read\(\)/, "(read() takes the next letter out of the mailbox.)"],
  [/keypad\.getKey\(\)/, "(getKey() tells us which key is being pressed right now, or nothing.)"],
  [/distanceCm\(\)|readCm\(\)/, "(That's the ultrasonic sensor measuring, in centimetres.)"],
  [/OnLine\(\)/, "(leftOnLine() and rightOnLine() answer: is that sensor over the black tape?)"],
  [/PICC_IsNewCardPresent/, "(PICC_IsNewCardPresent() asks: is a card near the reader?)"],
  [/display\.begin/, "(display.begin() knocks on the screen's door, address 0x3C.)"],
  [/WiFi\.beginAP/, "(WiFi.beginAP() makes the rover create its own WiFi network.)"],
  [/laser\.readRange/, "(That long command asks the laser for one distance, in millimetres.)"],
  [/laser\.timeoutOccurred/, "(timeoutOccurred() is true when the laser gave up.)"],
  [/laser\.init/, "(laser.init() wakes the laser and reports whether it was found.)"],
  [/String\(/, "(String() turns a number into text, so it can be glued to other text.)"],
  [/WiFi\.status/, "(WiFi.status() reports how the WiFi chip is doing.)"],
  [/WiFi\.localIP/, "(WiFi.localIP() is the rover's address on your WiFi.)"],
  [/server\.available/, "(server.available() checks: is anyone knocking?)"],
  [/client\.available/, "(client.available() asks: is the phone still sending letters?)"],
  [/readStringUntil/, "(readStringUntil() reads the phone's message up to the end of its first line.)"],
  [/indexOf/, "(indexOf() hunts for some text inside a longer text. It answers -1 when it can't find it.)"],
  [/substring|toInt/, "(substring() cuts out a piece of text. toInt() turns text like \"200\" into the number 200.)"],
  [/charAt/, "(charAt() picks one letter out of a text.)"],
  [/ \? .+ : /, "(A ? B : C is a mini if: when A is true use B, otherwise use C.)"],
  [/\|\|/, "(|| means OR.)"],
  [/&&/, "(&& means AND.)"],
  [/(^|[^=!<>])!(?!=)/, "(! means NOT.)"],
  [/==/, "(== asks: are these two the same? One = would put a value in a box instead.)"],
  [/!=/, "(!= asks: are these two different?)"]
];

function explainStmts(s) {
  s = s.trim().replace(/^\{\s*/, "").replace(/\s*\}$/, "");
  return s.split(";").map(x => x.trim()).filter(Boolean).map(x => core(x + ";")).join(" Then: ");
}
function core(t) {
  t = t.trim();
  let m;
  if (t === "{") return "A block starts here.";
  if (t === "};") return "That's the end of the table.";
  if (t === "}") return "This } closes a block. Look upwards for the { that opened it. They always come in pairs, like brackets in maths.";
  if (t === "while (true) {}") return "Freeze! Something is wrong, so the board stops right here and goes no further.";
  if (/^while \(!Serial\b/.test(t)) return "Give the laptop up to 3 seconds to open the chat. Otherwise we'd miss the first messages.";
  if (/^while \(client\.available\(\)\) client\.read\(\);$/.test(t)) return "Throw away the rest of the phone's message. We only needed its first line.";
  if ((m = /^(?:\} )?else if \(/.exec(t)) || (m = /^if \(/.exec(t))) {
    const [cond, rest] = parenSplit(t, m[0].length - 1);
    const q = `${/else/.test(m[0]) ? "If not, try another question" : "A question"}: is ${cond} true?`;
    return /^\{?$/.test(rest) ? `${q} If yes, do the lines inside the { }. If no, skip them.` : `${q} If yes: ${explainStmts(rest)}`;
  }
  if ((m = /^(?:\} )?else\b\s*(.*)$/.exec(t))) return /^\{?$/.test(m[1]) ? "Otherwise... This part runs only when the answer to the question above was no." : `Otherwise: ${explainStmts(m[1])}`;
  if ((m = /^for \((?:\w+ )?(\w+) = (\w+); \1 < (.+); \1\+\+\) \{$/.exec(t))) return `A counting loop. ${m[1]} starts at ${m[2]} and goes up by one each lap. The laps continue while ${m[1]} is less than ${m[3]}.${isNum(m[3]) && m[2] === "0" ? ` So the lines inside run ${m[3]} times.` : ""}`;
  if ((m = /^for \(int (\w+) = (\w+); \1 <= (\w+); \1 \+= (\w+)\) \{$/.exec(t))) return `A counting loop. ${m[1]} starts at ${m[2]} and jumps up by ${m[4]} each lap, until it passes ${m[3]}. The lines inside run once for every value.`;
  if (/^while \(WiFi\.begin/.test(t)) return "Try to join the WiFi. Not connected yet? Then do the lines inside and try again.";
  if (/^while \(WiFi\.localIP/.test(t)) return "Wait here until the WiFi router has given the rover an address.";
  if ((m = /^while \(/.exec(t))) {
    const [cond, rest] = parenSplit(t, m[0].length - 1);
    return /^\{?$/.test(rest) ? `Keep doing the lines inside the { } for as long as ${cond} is true.` : `For as long as ${cond} is true: ${explainStmts(rest)}`;
  }
  if ((m = /^switch \((\w+)\) \{$/.exec(t))) return `Look at what's in ${m[1]}, then jump to the "case" line that matches. It's like a row of labelled doors.`;
  if ((m = /^((?:case '(?:\\.|.)':\s*)+)(.*)$/.exec(t))) {
    const ks = m[1].match(/'(?:\\.|.)'/g).join(" or ");
    return m[2] ? `Is it ${ks}? Then: ${explainStmts(m[2])}` : `Is it ${ks}? Then do the lines below.`;
  }
  if ((m = /^default:\s*(.*)$/.exec(t))) return m[1] ? `None of the above? Then: ${explainStmts(m[1])}` : "None of the above? Then do the lines below.";
  if ((m = /^(void|long|int|bool) (\w+)\((.*)\)\s*\{$/.exec(t))) {
    if (m[2] === "setup") return "setup() starts here. The board runs this part once, right after it switches on. Think of it as getting ready in the morning.";
    if (m[2] === "loop") return "loop() starts here. When the board reaches the end of it, it jumps straight back to the top and goes again. Forever!";
    return `We're inventing our own command, ${m[2]}().${m[3] ? ` To use it you must hand it: ${m[3]}.` : ""}${m[1] !== "void" ? " When it's done, it hands back a number." : ""} The lines down to the matching } are its recipe.`;
  }
  if ((m = /^(?:const )?\w+ (\w+)(?:\[[^\]]*\])+ = \{$/.exec(t))) return `A table called ${m[1]} starts here. The rows below fill it in.`;
  for (const [re, fn] of STMT) if ((m = re.exec(t))) return fn(m);
  return FALLBACK;
}
function explainLine(body) {
  const t = body.trim();
  let m, out;
  if (/^\{.*\},?$/.test(t)) return /'/.test(t) ? "One row of the keypad, exactly as printed on its buttons." : "One row of the picture. 1 = LED on, 0 = LED off. Squint and you can see the shape!";
  if (/^#if __has_include/.test(t)) return "A question for the compiler (the program that builds your sketch): did you make a tab called wifi_secrets.h? If yes, use it.";
  if ((m = /^#if (\w+)/.exec(t))) return `A question for the compiler: is ${m[1]} switched on (set to 1)? If not, the lines down to #else or #endif are left out of the program completely.`;
  if (t === "#else") return "Otherwise, the compiler uses the lines from here down to #endif.";
  if (t === "#endif") return "End of the compiler's question.";
  if ((m = /^#define (\w+) (.+)$/.exec(t))) return `A note to the compiler: wherever you see ${m[1]}, read it as ${m[2]}.`;
  if ((m = /^#include\s*[<"](.+?)[>"]/.exec(t))) return `Borrow some ready-made code: ${LIBS[m[1]] || "the " + m[1] + " library"}. Why write it all ourselves when someone already has?`;
  const many = (t.match(/;/g) || []).length > 1 && !/^(for|if|else|\} else|case|default|while)\b/.test(t);
  out = many ? explainStmts(t) : core(t);
  const bare = t.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:\\.|.)'/g, "''");
  const notes = NOTES.filter(([re]) => re.test(bare) && !(t.startsWith("display.begin") && re.source.includes("display"))).slice(0, 2).map(n => n[1]);
  return notes.length ? `${out} ${notes.join(" ")}` : out;
}
function explainFile(code) {
  let raw = false;
  return code.split("\n").map(line => {
    if (raw) {
      if (/\)rawliteral";/.test(line)) { raw = false; return "That's the end of the web page."; }
      return "This is part of the web page, written in the web's own languages (HTML, CSS and JavaScript). The board doesn't understand it. It just stores it and posts it to the phone, like a letter in an envelope.";
    }
    const [body, com] = splitComment(line);
    if (!body.trim()) {
      if (!com) return "An empty line. It does nothing. It's there to give your eyes a rest, like a new paragraph in a book.";
      if (/^\/\/\s*=+/.test(com)) return "Just decoration. It starts with //, so the board ignores it.";
      if (/^\/\/\s*[\w.]+\(.*\);/.test(com)) return "Real code that's been switched off by the // in front. Delete the // and it wakes up.";
      return "A note for humans. The board skips everything after //. Good programmers leave notes like this for their future selves.";
    }
    if (/R"rawliteral\(/.test(body)) { raw = true; return "Here comes PAGE: the whole web page the rover sends to your phone. Everything down to )rawliteral\" is that page."; }
    return explainLine(body);
  });
}

// ---------------------------------------------------------------------
// "Guess first" questions.  [pattern, kind, m => ({ q, hint, right, wrong: [a, b] })]
// Each KIND is asked once per visit, so it stays fun and never nags.
// ---------------------------------------------------------------------
const QUIZ = [
  [/^void setup\(\)/, "setup", () => ({ q: "How many times does the board run setup()?", hint: "Think about what \"set up\" means. How often do you set up a board game?", right: "Once, when it switches on", wrong: ["Again and again, forever", "Only when you press a button"] })],
  [/^void loop\(\)/, "loop", () => ({ q: "What happens when the board reaches the end of loop()?", hint: "The clue is in the name.", right: "It jumps back to the top and goes again", wrong: ["The program ends", "The board switches off"] })],
  [/^Serial\.begin\((\d+)\);$/, "baud", m => ({ q: `What do you think ${m[1]} is?`, hint: "You choose the very same number in the Serial Monitor.", right: "The speed the board and laptop chat at", wrong: ["The number of LEDs on the board", "A secret password"] })],
  [/^Serial\.println\(".*"\);$/, "println", () => ({ q: "Where will these words show up?", hint: "\"Serial\" is the chat line that runs through the USB cable.", right: "In the Serial Monitor on the laptop", wrong: ["On the LED matrix", "On your phone"] })],
  [/^delay\((\d+)\);$/, "delay", m => ({ q: `How long does the board wait here?`, hint: "The number is in milliseconds. 1000 of them make one second.", right: secs(m[1]), wrong: [`${m[1]} seconds`, `${m[1]} minutes`] })],
  [/^delayMicroseconds\(/, "micro", () => ({ q: "How long is one microsecond?", hint: "\"Micro\" means very, very small. Smaller than \"milli\".", right: "A millionth of a second", wrong: ["A thousandth of a second", "A tenth of a second"] })],
  [/^digitalWrite\((.+), HIGH\);$/, "high", m => ({ q: `What happens to pin ${m[1]}?`, hint: "HIGH and LOW are the two positions of a switch.", right: "It switches ON (5 volts)", wrong: ["It switches OFF", "The board measures it"] })],
  [/^digitalWrite\((.+), LOW\);$/, "low", m => ({ q: `What happens to pin ${m[1]}?`, hint: "HIGH and LOW are the two positions of a switch.", right: "It switches OFF (0 volts)", wrong: ["It switches ON", "It starts blinking"] })],
  [/^pinMode\((.+), (OUTPUT|INPUT)\);$/, "pinmode", m => ({ q: `Will the board talk or listen on pin ${m[1]}?`, hint: "OUTPUT = out of the board. INPUT = into the board.", right: m[2] === "OUTPUT" ? "Talk: it sends signals out" : "Listen: it reads signals coming in", wrong: [m[2] === "OUTPUT" ? "Listen: it reads signals coming in" : "Talk: it sends signals out", "Both at the same time"] })],
  [/^#include/, "include", () => ({ q: "Why does a sketch borrow a library?", hint: "Imagine having to write the instructions for every single dot on a screen yourself.", right: "So we don't have to write that code ourselves", wrong: ["To make the battery last longer", "To make the board bigger"] })],
  [/^const \w[\w ]* \w+(\[\])? = [^{]+;$/, "const", () => ({ q: "This line starts with const. Can the value change while the program runs?", hint: "const is short for \"constant\". What does constant mean?", right: "No, it is locked", wrong: ["Yes, at any time", "Only inside loop()"] })],
  [/^(int|long|bool|char|String|unsigned long) (\w+) = .*;$/, "var", m => ({ q: `This makes a box called ${m[2]}. What can a "${m[1]}" box hold?`, hint: m[1] === "bool" ? "bool has only two possible values." : m[1] === "String" ? "A string of letters makes..." : m[1] === "char" ? "char is short for character." : /long/.test(m[1]) ? "\"long\" means there is room for a long number." : "int is short for integer, a maths word.", right: TYPES[m[1]].replace(/^a |^only /, "").replace(/^./, c => c.toUpperCase()), wrong: m[1] === "bool" ? ["Any whole number", "Words"] : m[1] === "String" ? ["Only true or false", "Only whole numbers"] : m[1] === "char" ? ["A whole sentence", "Only true or false"] : ["Words", "Only true or false"] })],
  [/^if \(/, "if", () => ({ q: "When do the lines belonging to this \"if\" run?", hint: "Read it aloud like a sentence: \"IF it is raining, take an umbrella.\"", right: "Only when the thing in the brackets is true", wrong: ["Always", "Only the very first time"] })],
  [/^(\} )?else\b(?! if)/, "else", () => ({ q: "When does the \"else\" part run?", hint: "\"IF it is raining take an umbrella, ELSE wear sunglasses.\"", right: "When the question above was NOT true", wrong: ["When the question above was true", "Every time, no matter what"] })],
  [/^for \((?:\w+ )?(\w+) = 0; \1 < (\d+); \1\+\+\) \{$/, "for", m => ({ q: "How many times do the lines inside this loop run?", hint: `Count the laps: ${m[1]} starts at 0 and stops before it reaches ${m[2]}.`, right: `${m[2]} times`, wrong: [`${+m[2] + 1} times`, "Once"] })],
  [/^case '(.)':/, "case", m => ({ q: "When does this line run?", hint: "The switch above looks at one letter and picks the matching case.", right: `When the letter is ${m[1]}`, wrong: ["Every time round", "Only when no other case matches"] })],
  [/^\}$/, "brace", () => ({ q: "This } closes a block. Which symbol opened it?", hint: "They are a matching pair, like ( and ).", right: "{", wrong: ["(", "["] })],
  [/^display\.display\(\);$/, "display", () => ({ q: "What if we deleted this line?", hint: "All the display commands before it draw on a hidden sketch pad.", right: "Nothing would appear on the screen", wrong: ["The screen would get brighter", "The words would be upside down"] })],
  [/^rover\.tracks\.(forward|backward)\((\w+)\);/, "speed", () => ({ q: "What is the fastest speed number a track can have?", hint: "It's the biggest number that fits in one byte.", right: "255", wrong: ["100", "1000"] })],
  [/^rover\.tracks\.spin(Left|Right)\(/, "spin", () => ({ q: "How does a tracked rover spin on the spot?", hint: "Think of a tank, or of paddling a canoe on one side only.", right: "One track forwards, the other backwards", wrong: ["Both tracks forwards", "It lifts one track off the ground"] })],
  [/^\w+\.write\((\w+)\);$/, "servo", () => ({ q: "Which angles can our little servo turn to?", hint: "It can't spin all the way round. Half a circle is its limit.", right: "0 to 180 degrees", wrong: ["0 to 360 degrees", "Any angle, round and round"] })],
  [/^return .+;$/, "return", () => ({ q: "Where does the returned answer go?", hint: "Somebody used this command and is waiting for its result.", right: "Back to the line that used this command", wrong: ["To the Serial Monitor", "It gets thrown away"] })],
  [/^\/\//, "comment", () => ({ q: "Does the board run this line?", hint: "Look at the two characters it starts with.", right: "No, it's a note for humans", wrong: ["Yes, every time", "Yes, but only once"] })]
];
function quizFile(code) {
  let raw = false;
  return code.split("\n").map((line, i) => {
    if (raw) { if (/\)rawliteral";/.test(line)) raw = false; return null; }
    if (/R"rawliteral\(/.test(line)) { raw = true; return null; }
    const [body, com] = splitComment(line);
    const t = body.trim() || (/^\/\/\s*=+/.test(com) ? "" : com.trim());
    if (!t) return null;
    for (const [re, kind, make] of QUIZ) {
      const m = re.exec(t);
      if (!m) continue;
      const z = make(m), options = [z.right, ...z.wrong], turn = i % 3;      // rotate so the right answer moves around
      const order = [0, 1, 2].map(n => (n + turn) % 3);
      return { kind, q: z.q, hint: z.hint, options: order.map(n => options[n]), answer: order.indexOf(0) };
    }
    return null;
  });
}
