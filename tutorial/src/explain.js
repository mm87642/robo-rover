// =====================================================================
//  Robo Rover tutorial - CODE EXPLAINER
//  Turns each line of a sketch into a plain-English meaning.
//  explainFile(code) returns one explanation per line.
//  To teach it a new command, add a line to METHODS or STMT below.
// =====================================================================
const FALLBACK = "This line works together with the lines around it. Tap the lines above and below to see the whole picture.";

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
const show = a => /^".*"$/.test(a) ? `the words ${a}` : /, HEX$/.test(a) ? `the value of ${a.replace(/, HEX$/, "")}, written in HEX` : `the value of ${a}`;

const LIBS = {
  "Wire.h": "the I2C library, for parts that talk over the SDA and SCL wires",
  "Adafruit_GFX.h": "a drawing library (text, lines, boxes)",
  "Adafruit_SSD1306.h": "the library that knows how to talk to our OLED screen",
  "SPI.h": "the SPI library, the 4-wire language the RFID reader speaks",
  "MFRC522.h": "the library for the RFID reader",
  "Keypad.h": "the library that works out which keypad button is pressed",
  "Servo.h": "the library that moves servo motors to an angle",
  "RoverKit.h": "our own rover helper. It knows every pin and gives us easy commands like rover.tracks.forward()",
  "WiFiS3.h": "the WiFi library for the UNO R4 WiFi",
  "VL53L0X.h": "the library for the VL53L0X laser distance sensor",
  "wifi_secrets.h": "your own tab holding the WiFi name and password",
  "ArduinoGraphics.h": "a library for drawing text",
  "Arduino_LED_Matrix.h": "the library for the board's built-in LED matrix"
};
const OBJ = {
  Adafruit_SSD1306: "our helper for the OLED screen. 128 and 64 are the screen's width and height in dots",
  MFRC522: "our helper for the RFID reader, and tells it which two pins the reader uses",
  Servo: "our helper for the servo motor",
  Rover: "our rover helper. Every rover command starts with its name",
  ArduinoLEDMatrix: "our helper for the built-in LED matrix",
  WiFiServer: "a tiny web server inside the rover. 80 is the usual door number (port) for web pages",
  WiFiClient: "our line to a phone, if one has just asked for something",
  Keypad: "our keypad helper, and tells it which keys and pins we use",
  VL53L0X: "our helper for the laser distance sensor"
};
const TYPES = {
  int: "whole numbers", long: "big whole numbers", "unsigned long": "very big whole numbers", "unsigned int": "whole numbers",
  bool: "true or false", char: "letters", byte: "small numbers (0 to 255)", uint8_t: "small numbers (0 to 255)", String: "words", float: "numbers with a decimal point"
};
const ARM = { base: "base motor (it turns the whole arm)", boom: "boom motor (it lifts the arm)", grip: "claw motor" };

// object.method(...) commands
const METHODS = {
  "matrix.begin": () => "Switches on the LED matrix.",
  "matrix.beginDraw": () => "Starts a new picture for the LED matrix.",
  "matrix.stroke": () => "Chooses the drawing colour: LEDs on.",
  "matrix.textScrollSpeed": a => `Sets how fast the words slide: one step every ${a} milliseconds. A smaller number is faster.`,
  "matrix.textFont": () => "Chooses letters that are 5 dots wide and 7 dots tall.",
  "matrix.beginText": () => "Starts writing at the left edge of the matrix.",
  "matrix.println": a => `Gives the matrix ${show(a)} to write.`,
  "matrix.endText": () => "Finishes the words and makes them slide to the left.",
  "matrix.endDraw": () => "Shows the finished picture on the LEDs.",
  "matrix.renderBitmap": a => `Shows the picture stored in ${a.split(",")[0]} on the LEDs (8 rows, 12 columns).`,
  "display.begin": () => "Says hello to the OLED screen at its address, 0x3C.",
  "display.clearDisplay": () => "Wipes the drawing board clean. Nothing changes on the glass until display.display().",
  "display.setTextColor": () => "Chooses white dots for the writing.",
  "display.setTextSize": a => `Sets the letter size to ${a}. 1 is the smallest.`,
  "display.setCursor": a => `Moves the writing position to (${a}): dots across, then dots down.`,
  "display.println": a => `Writes ${show(a)} on the drawing board, then moves to the next line.`,
  "display.print": a => `Writes ${show(a)} on the drawing board.`,
  "display.fillRect": () => "Draws a filled box. Its numbers are: across, down, width, height.",
  "display.display": () => "Sends the finished drawing to the screen. Now you can see it.",
  "SPI.begin": () => "Starts SPI, the 4-wire language the RFID reader speaks.",
  "rfid.PCD_Init": () => "Wakes up the RFID reader.",
  "rfid.PICC_HaltA": () => "Tells the card to stay quiet until it is taken away and shown again.",
  "latch.attach": a => `Tells the servo helper that the servo's signal wire is on pin ${a}.`,
  "latch.write": a => `Turns the servo to the angle ${a}.`,
  "server.begin": () => "Starts the rover's tiny web server, ready for a phone or the app.",
  "scanner.attach": () => "Tells the servo helper which pin the scanner servo's signal wire is on (D0).",
  "scanner.write": a => a === "90" ? "Turns the scanner to 90 degrees: straight ahead." : `Turns the scanner servo to the angle ${a}.`,
  "Wire.begin": () => "Starts I2C, the two-wire language the laser sensor speaks.",
  "laser.setTimeout": a => `Tells the laser to give up on a measurement after ${a} milliseconds.`,
  "sendHeader": () => "Runs our own sendHeader() command: it sends the short 'envelope' every answer starts with.",
  "reply": () => "Runs our own reply() command: it sends the envelope, then the answer.",
  "sendScan": () => "Runs our own sendScan() command: sweep the sensor and send every measurement.",
  "client.print": a => a === "PAGE" ? "Sends the whole web page to the phone." : /text\/html/.test(a) ? "Tells the phone: OK, a web page is coming." : /HTTP|Access-Control/.test(a) ? "Sends part of the envelope: it says the request worked and that our app is allowed to read the answer." : /^"/.test(a) ? `Sends the text ${a} to the app.` : `Sends the value of ${a} to the app.`,
  "client.setTimeout": a => `Waits at most ${a} milliseconds for the phone to finish talking.`,
  "client.stop": () => "Hangs up. This chat with the phone is finished.",
  "client.read": () => "Takes the next letter the phone sent.",
  "rover.begin": () => "Gets the rover ready: sets up every motor pin and sensor pin.",
  "rover.stopEverything": () => "Stops both tracks and every arm motor.",
  "rover.tracks.forward": a => `Drives both tracks forward at speed ${a}. Speed goes from 0 (stopped) to 255 (flat out).`,
  "rover.tracks.backward": a => `Drives both tracks backwards at speed ${a}.`,
  "rover.tracks.spinLeft": a => `Spins the rover left on the spot at speed ${a}: left track backwards, right track forwards.`,
  "rover.tracks.spinRight": a => `Spins the rover right on the spot at speed ${a}: left track forwards, right track backwards.`,
  "rover.tracks.drive": a => `Sets the two tracks separately (${a}): left speed, then right speed. Different speeds make the rover curve. A minus speed means backwards.`,
  "rover.tracks.stop": () => "Stops both tracks.",
  "rover.tracks.left.setReversed": () => "Flips the left track's direction in the code, so you don't have to swap wires.",
  "rover.tracks.right.setReversed": () => "Flips the right track's direction in the code, so you don't have to swap wires."
};
for (const [k, name] of Object.entries(ARM)) {
  METHODS[`rover.arm.${k}.run`] = a => `Starts the ${name}, ${a.startsWith("-") ? "the other way" : "one way"}, at full power. It keeps going until it is told to stop.`;
  METHODS[`rover.arm.${k}.stop`] = () => `Stops the ${name}.`;
  METHODS[`rover.arm.${k}.pulse`] = a => `Runs the ${name} ${a.startsWith("-") ? "the other way" : "one way"} for a short moment (${a.split(",")[1].trim()} milliseconds), then stops it.`;
  METHODS[`rover.arm.${k}.setReversed`] = () => `Flips the direction of the ${name} in the code, so you don't have to swap wires.`;
}

// whole statements
const STMT = [
  [/^Serial\.begin\((\d+)\);$/, m => `Opens the chat line between the board and the laptop (through the USB cable) at ${m[1]} baud. Baud is the talking speed, so the Serial Monitor must be set to ${m[1]} too.`],
  [/^Serial1\.begin\((\d+)\);$/, m => `Opens a second chat line, on pins D0 and D1, for the Bluetooth module. It talks at ${m[1]} baud.`],
  [/^Serial\.println\(\);$/, () => "Starts a new line in the Serial Monitor."],
  [/^Serial\.println\((.*)\);$/, m => `Sends ${show(m[1])} to the Serial Monitor, then starts a new line.`],
  [/^Serial\.print\((.*)\);$/, m => `Sends ${show(m[1])} to the Serial Monitor and stays on the same line.`],
  [/^delay\((.+)\);$/, m => isNum(m[1]) ? `Waits ${m[1]} milliseconds (${m[1] / 1000} seconds). Nothing else happens during the wait.` : `Waits for ${m[1]} milliseconds.`],
  [/^delayMicroseconds\((.+)\);$/, m => `Waits ${m[1]} millionths of a second. Very short!`],
  [/^pinMode\((.+), OUTPUT\);$/, m => `Makes pin ${m[1]} an output: the board will send signals out of it.`],
  [/^pinMode\((.+), INPUT\);$/, m => `Makes pin ${m[1]} an input: the board will listen to it.`],
  [/^digitalWrite\((.+), HIGH\);$/, m => `Switches pin ${m[1]} ON (5 volts).`],
  [/^digitalWrite\((.+), LOW\);$/, m => `Switches pin ${m[1]} OFF (0 volts).`],
  [/^randomSeed\(/, () => "Shuffles the random numbers using electrical noise from an empty pin, so the rover turns differently on every run."],
  [/^beep\((.+),\s*(.+)\);$/, m => `Runs our own beep() command: ${m[1]} beep${m[1] === "1" ? "" : "s"}, each ${m[2]} milliseconds long.`],
  [/^step\((.*)\);$/, () => "Runs our own step() command: print the message, wait 1.5 seconds, then stop the tracks."],
  [/^handle\((.*)\);$/, () => "Runs our own handle() command, which decides what the rover does for that letter."],
  [/^break;$/, () => "This case is finished: leave the switch."],
  [/^return;$/, () => "Stops this command here and goes back."],
  [/^return (.+);$/, m => `Hands back the answer ${m[1]} and finishes this command.`],
  [/^uint8_t emptyFrame.*;$/, () => "Makes an empty picture called emptyFrame: every LED off."],
  [/^const \w+ (\w+ = [^,;]+(?:, \w+ = [^,;]+)+);$/, m => `Gives names to numbers that never change: ${m[1]}.`],
  [/^(const )?(unsigned long|unsigned int|int|long|bool|char|byte|uint8_t|String|float) (\w+)((?:\[[^\]]*\])*)\s*=\s*(.*);$/, m =>
    m[5].startsWith("{") ? `Makes a list called ${m[3]} that holds ${m[5].slice(1, -1)}.`
      : m[1] ? `Gives the name ${m[3]} to ${m[5]}. It never changes while the program runs.`
        : `Makes a box (a variable) called ${m[3]} and puts ${m[5]} in it. This kind of box holds ${TYPES[m[2]]}.`],
  [/^(unsigned long|int|long|bool|char|String) (\w+);$/, m => `Makes an empty box (a variable) called ${m[2]}, for ${TYPES[m[1]]}.`],
  [/^([A-Z]\w+) (\w+)(?:\(.*\)| = .*)?;$/, m => `Creates "${m[2]}": ${OBJ[m[1]] || "a helper object"}.`],
  [/^(\w+) \+= (.*);$/, m => `Adds ${m[2]} onto the end of ${m[1]}.`],
  [/^(\w+) = (.*);$/, m => `Puts ${m[2]} into the box called ${m[1]}, replacing what was there.`],
  [/^([\w.]+)\((.*)\);$/, m => METHODS[m[1]] ? METHODS[m[1]](m[2]) : `Runs the command ${m[1]}().`]
];

// extra hints added when a line uses one of these
const NOTES = [
  [/\bmillis\(\)/, "millis() is the number of milliseconds since the board switched on."],
  [/\bpulseIn\(/, "pulseIn() times how long a pin stays ON, in millionths of a second."],
  [/\bmap\(/, "map() stretches a number from one range into another range."],
  [/\bconstrain\(/, "constrain() keeps a number between a lowest and a highest value."],
  [/\brandom\(/, "random() picks a surprise number."],
  [/\bdigitalRead\(/, "digitalRead() asks a pin: are you ON (HIGH) or OFF (LOW)?"],
  [/Serial1?\.available\(\)/, "available() asks: has a new letter arrived?"],
  [/Serial1?\.read\(\)/, "read() takes the next letter that arrived."],
  [/keypad\.getKey\(\)/, "getKey() gives the key being pressed right now, or nothing."],
  [/distanceCm\(\)|readCm\(\)/, "It measures the distance in centimetres with the ultrasonic sensor."],
  [/OnLine\(\)/, "leftOnLine() and rightOnLine() say whether that sensor is over the black tape."],
  [/PICC_IsNewCardPresent/, "PICC_IsNewCardPresent() asks: is a card close to the reader?"],
  [/display\.begin/, "display.begin() says hello to the screen at its address, 0x3C."],
  [/WiFi\.beginAP/, "WiFi.beginAP() makes the rover create its own WiFi network."],
  [/laser\.readRange/, "readRangeSingleMillimeters() asks the laser for one distance, in millimetres."],
  [/laser\.timeoutOccurred/, "timeoutOccurred() is true when the laser gave up without an answer."],
  [/laser\.init/, "laser.init() wakes up the laser sensor and says whether it was found."],
  [/String\(/, "String() turns a number into text."],
  [/WiFi\.status/, "WiFi.status() reports how the WiFi chip is doing."],
  [/WiFi\.localIP/, "WiFi.localIP() is the rover's address on the network."],
  [/server\.available/, "server.available() checks whether a phone has just asked for something."],
  [/client\.available/, "client.available() asks: has the phone sent more letters?"],
  [/readStringUntil/, "readStringUntil() reads the phone's message up to the end of its first line."],
  [/indexOf/, "indexOf() finds where some text sits inside a longer text. It gives -1 when the text isn't there."],
  [/substring|toInt/, "substring() cuts out a piece of text, and toInt() turns text like \"200\" into the number 200."],
  [/charAt/, "charAt() picks one letter out of a text."],
  [/ \? .+ : /, "A ? B : C means: if A is true use B, otherwise use C."],
  [/\|\|/, "|| means OR."],
  [/&&/, "&& means AND."],
  [/(^|[^=!<>])!(?!=)/, "! means NOT."],
  [/==/, "== asks: are these two equal?"],
  [/!=/, "!= asks: are these two different?"]
];

function explainStmts(s) {
  s = s.trim().replace(/^\{\s*/, "").replace(/\s*\}$/, "");
  return s.split(";").map(x => x.trim()).filter(Boolean).map(x => core(x + ";")).join(" Next: ");
}
function core(t) {
  t = t.trim();
  let m;
  if (t === "{") return "Start of a block.";
  if (t === "};") return "End of the table that started above.";
  if (t === "}") return "End of the block that started at the matching {.";
  if (t === "while (true) {}") return "Stops here forever. Something went wrong, so the program must not carry on.";
  if (/^while \(!Serial\b/.test(t)) return "Waits up to 3 seconds for the laptop's Serial Monitor to connect.";
  if (/^while \(client\.available\(\)\) client\.read\(\);$/.test(t)) return "Throws away the rest of the phone's message. We only needed its first line.";
  if ((m = /^(?:\} )?else if \(/.exec(t)) || (m = /^if \(/.exec(t))) {
    const [cond, rest] = parenSplit(t, m[0].length - 1);
    const q = `${/else/.test(m[0]) ? "Otherwise, asks" : "Asks"}: is "${cond}" true?`;
    return /^\{?$/.test(rest) ? `${q} If yes, do the lines inside the { }.` : `${q} If yes: ${explainStmts(rest)}`;
  }
  if ((m = /^(?:\} )?else\b\s*(.*)$/.exec(t))) return /^\{?$/.test(m[1]) ? "Otherwise (when the question above was not true), do the lines inside the { }." : `Otherwise: ${explainStmts(m[1])}`;
  if ((m = /^for \((?:\w+ )?(\w+) = (\w+); \1 < (.+); \1\+\+\) \{$/.exec(t))) return `A counting loop. ${m[1]} starts at ${m[2]} and goes up by 1 each time round. The lines inside the { } repeat while ${m[1]} is less than ${m[3]}.`;
  if ((m = /^for \(int (\w+) = (\w+); \1 <= (\w+); \1 \+= (\w+)\) \{$/.exec(t))) return `A counting loop. ${m[1]} starts at ${m[2]} and grows by ${m[4]} each time round, until it passes ${m[3]}. The lines inside the { } run once for every value.`;
  if (/^while \(WiFi\.begin/.test(t)) return "Tries to join the WiFi. While it has not connected yet, it repeats the lines inside the { }.";
  if (/^while \(WiFi\.localIP/.test(t)) return "Waits until the WiFi router has given the rover an address.";
  if ((m = /^while \(/.exec(t))) {
    const [cond, rest] = parenSplit(t, m[0].length - 1);
    return /^\{?$/.test(rest) ? `Keeps repeating the lines inside the { } while "${cond}" is true.` : `Keeps repeating while "${cond}" is true: ${explainStmts(rest)}`;
  }
  if ((m = /^switch \((\w+)\) \{$/.exec(t))) return `Looks at ${m[1]} and jumps to the matching "case" line below.`;
  if ((m = /^((?:case '(?:\\.|.)':\s*)+)(.*)$/.exec(t))) {
    const ks = m[1].match(/'(?:\\.|.)'/g).join(" or ");
    return m[2] ? `If the letter is ${ks}: ${explainStmts(m[2])}` : `If the letter is ${ks}, do the lines below.`;
  }
  if ((m = /^default:\s*(.*)$/.exec(t))) return m[1] ? `If no case above matched: ${explainStmts(m[1])}` : "If no case above matched, do the lines below.";
  if ((m = /^(void|long|int|bool) (\w+)\((.*)\)\s*\{$/.exec(t))) {
    if (m[2] === "setup") return "Start of setup(). Everything between this { and its matching } runs once, when the board switches on.";
    if (m[2] === "loop") return "Start of loop(). Everything between this { and its matching } runs again and again, forever.";
    return `Makes our own command called ${m[2]}().${m[3] ? ` It must be given: ${m[3]}.` : ""}${m[1] !== "void" ? " When it finishes, it hands back a number." : ""} The lines down to the matching } say what it does.`;
  }
  if ((m = /^(?:const )?\w+ (\w+)(?:\[[^\]]*\])+ = \{$/.exec(t))) return `Starts a table called ${m[1]}. The rows below fill it in.`;
  for (const [re, fn] of STMT) if ((m = re.exec(t))) return fn(m);
  return FALLBACK;
}
function explainLine(body) {
  const t = body.trim();
  let m, out;
  if (/^\{.*\},?$/.test(t)) return /'/.test(t) ? "One row of the keypad: the letters printed on its four keys." : "One row of the picture: 1 means that LED is on, 0 means off.";
  if (/^#if __has_include/.test(t)) return "Asks the compiler: does a tab called wifi_secrets.h exist in this sketch? The lines down to #else are used only if it does.";
  if ((m = /^#if (\w+)/.exec(t))) return `Asks the compiler: is ${m[1]} switched on (set to 1)? The lines down to #else or #endif are only built into the program if it is.`;
  if (t === "#else") return "Otherwise, the compiler uses the lines from here down to #endif.";
  if (t === "#endif") return "End of the #if question above.";
  if ((m = /^#define (\w+) (.+)$/.exec(t))) return `Tells the compiler: wherever the name ${m[1]} appears, read it as ${m[2]}.`;
  if ((m = /^#include\s*[<"](.+?)[>"]/.exec(t))) return `Borrows ready-made code: ${LIBS[m[1]] || "the " + m[1] + " library"}.`;
  const many = (t.match(/;/g) || []).length > 1 && !/^(for|if|else|\} else|case|default|while)\b/.test(t);
  out = many ? explainStmts(t) : core(t);
  const bare = t.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:\\.|.)'/g, "''");
  const notes = NOTES.filter(([re]) => re.test(bare) && !(t.startsWith("display.begin") && re.source.includes("display"))).slice(0, 3).map(n => n[1]);
  return notes.length ? `${out} ${notes.join(" ")}` : out;
}
function explainFile(code) {
  let raw = false;
  return code.split("\n").map(line => {
    if (raw) {
      if (/\)rawliteral";/.test(line)) { raw = false; return "End of the web page."; }
      return "Part of the web page, written in HTML, CSS and JavaScript. The phone's browser reads these lines. The board only stores them and sends them.";
    }
    const [body, com] = splitComment(line);
    if (!body.trim()) {
      if (!com) return "An empty line. It only makes the code easier to read.";
      if (/^\/\/\s*=+/.test(com)) return "A decoration line. It starts with //, so the board ignores it.";
      if (/^\/\/\s*[\w.]+\(.*\);/.test(com)) return "A line of code that is switched off by the // in front. Delete the // to switch it on.";
      return "A comment: a note for people. Anything after // is ignored by the board.";
    }
    if (/R"rawliteral\(/.test(body)) { raw = true; return "Starts PAGE: the web page the rover sends to your phone. Everything down to )rawliteral\" is that page."; }
    return explainLine(body);
  });
}
