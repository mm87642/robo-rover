// =====================================================================
//  Robo Rover tutorial - CONTENT
//  Everything the tutorial says lives in this file.
//  To add a project: copy one entry in PROJECTS, change it, then run
//      python3 tutorial/build.py
//  (see the "Make your own" page in the tutorial for the full steps).
// =====================================================================

// ---------------------------------------------------------------------
// PARTS - every component, explained.
//   nick    : a friendly nickname
//   what    : what it does, in one sentence
//   why     : why our rover needs it
//   how     : how it works, simply
//   careful : a mistake to avoid
//   protip  : an idea for later
// ---------------------------------------------------------------------
const PARTS = {
  unoR4: {
    name: "Arduino UNO R4 WiFi", nick: "The brain",
    what: "A tiny computer that runs the program you write. It reads the sensors, makes decisions and switches the motors on and off.",
    why: "Every robot needs a brain. Without it, the rover is only a toy that you steer with a remote. With it, the rover can think for itself.",
    how: "Your program is a list of instructions. The part called setup() runs once when the board turns on. The part called loop() runs again and again, thousands of times a second. The metal pins along the edges are the brain's hands: each pin can send out 5 volts (ON) or 0 volts (OFF), or listen to what a sensor is saying.",
    careful: "Never put more than 5 volts into a pin, and never connect 5V straight to GND. That is a short circuit and it can kill the board.",
    protip: "There is a second chip hiding on this board (an ESP32-S3). It does the WiFi and Bluetooth. The 12×8 LED matrix can be the rover's face: happy while driving, scared when it sees a wall."
  },
  usbc: {
    name: "USB-C cable", nick: "The lifeline",
    what: "Connects the board to your laptop. It carries power and your programs.",
    why: "This is how your code travels from the laptop into the brain.",
    how: "It looks like a phone charging cable, but it also carries data.",
    careful: "Some cables can only charge and can't carry data. If your laptop can't find the board, try a different cable first.",
    protip: "Once a program is uploaded, the board remembers it even when unplugged. On the rover, the batteries take over from the cable."
  },
  breadboard: {
    name: "Breadboard", nick: "The test bench",
    what: "A plastic board full of holes. Hidden metal strips inside join some of the holes together.",
    why: "It lets you connect parts without soldering, and change your mind as often as you like.",
    how: "Each short row of 5 holes is joined underneath. The long lines along the edges (red + and blue −) are for sharing power with lots of parts.",
    careful: "Two wires in the same row of 5 are connected, so it's easy to join things by accident. Check which row each leg is in.",
    protip: "A small 170-hole breadboard stuck on top of the rover makes a neat place to share 5V and GND."
  },
  jumpers: {
    name: "Jumper wires", nick: "The roads",
    what: "Short wires with a pin (male) or a socket (female) on each end.",
    why: "They carry power and signals between the parts.",
    how: "Male end = a pin that pushes in. Female end = a socket that a pin pushes into. Most modules have pins, so they need wires with female ends.",
    careful: "Give your colours a meaning and stick to it: red = 5V, black = GND. Future you will be very grateful.",
    protip: "On the rover, put a strip of tape on both ends of each wire and write where it goes."
  },
  oled: {
    name: "0.96\" OLED screen", nick: "The dashboard",
    what: "A tiny screen made of 128 × 64 dots that light up.",
    why: "The rover can show its distance, speed and messages without the laptop.",
    how: "It talks to the board in a language called I2C, using only two wires: SDA carries the data and SCL keeps the beat. Every I2C part has its own address, like a house number. This screen is usually 0x3C.",
    careful: "Don't leave exactly the same picture on screen for days. OLED dots can wear out unevenly.",
    protip: "Lots of I2C parts can share the same two wires. You can add more sensors later without using up more pins."
  },
  hcsr04: {
    name: "Ultrasonic sensor HC-SR04", nick: "The bat ears",
    what: "Measures how far away something is, from 2 cm to 4 metres.",
    why: "It lets the rover see walls and stop before it crashes.",
    how: "One silver circle shouts a click that's too high for people to hear. The other circle listens for the echo. Sound travels at about 343 metres per second, so the longer the echo takes, the further away the wall is. Bats and dolphins do the same thing.",
    careful: "Soft things like curtains and sofas swallow sound, and thin chair legs can be missed.",
    protip: "Mount it on a servo so the rover can look left and right before deciding which way to turn."
  },
  rc522: {
    name: "RFID reader + card", nick: "The key scanner",
    what: "Reads the secret ID number of a card or key-tag without touching it.",
    why: "It can be the rover's ignition key, or the key to your safe.",
    how: "The reader makes an invisible magnetic field. The card has a coil of wire and a tiny chip inside. The field powers the chip and it replies with its ID. Metro cards and office passes work exactly like this.",
    careful: "This one runs on 3.3 volts only. Connecting it to 5V can damage it.",
    protip: "Cards can store a little data too, like your name or a high score."
  },
  keypad: {
    name: "4×4 keypad", nick: "The code pad",
    what: "16 buttons: the digits, A–D, * and #.",
    why: "Type secret PINs, or pick a mode (A = follow a line, B = avoid walls...).",
    how: "The buttons sit in 4 rows and 4 columns. The board checks one row at a time to find which button is pressed. That's how 16 buttons need only 8 wires.",
    careful: "It's a thin membrane. Don't fold the ribbon cable sharply.",
    protip: "Build a mode menu: press A, B, C or D to switch what the rover does."
  },
  servo: {
    name: "SG90 servo", nick: "The precise turner",
    what: "A small motor that turns to an exact angle between 0° and 180°, and holds it.",
    why: "It's the latch for your safe, and later it can turn the camera or the distance sensor.",
    how: "Inside are a motor, some gears and a sensor that knows the position. You tell it an angle and it goes there. Its wires are brown = GND, red = 5V, orange = signal.",
    careful: "Don't twist the arm by hand, the plastic gears strip easily. It's also too weak for heavy lifting.",
    protip: "The MG996R is the big metal-gear brother, for a much stronger arm."
  },
  buzzer: {
    name: "Active buzzer", nick: "The voice",
    what: "Beeps whenever it gets power.",
    why: "Alarms, warnings and 'I heard you' beeps.",
    how: "It has its own tiny beat-maker inside. Give it 5V and it beeps. The kit also has a passive buzzer, which can play tunes with the tone() command.",
    careful: "It has a + leg (usually the longer one). The + goes to the Arduino pin.",
    protip: "Use the passive buzzer to play a start-up tune when the rover wakes up."
  },
  pir: {
    name: "PIR motion sensor HC-SR501", nick: "The heat detector",
    what: "Notices when a warm body (a person, a cat) moves in front of it.",
    why: "It's the core of the room alarm, and later of a night-patrol rover.",
    how: "Everything warm gives off invisible infrared light. The white dome is a lens that splits the room into zones. When warmth moves from one zone to another, the sensor says HIGH.",
    careful: "It needs 30–60 seconds to settle after power-on. The two orange knobs set how sensitive it is and how long it stays on.",
    protip: "Let it wake the rover from sleep when someone walks in, to save battery."
  },
  joystick: {
    name: "Joystick module", nick: "The thumbstick",
    what: "A stick like on a game controller. It reports left/right, up/down, and a press.",
    why: "It isn't used in the first projects. It's for your own handheld remote later.",
    how: "Inside are two knobs (potentiometers). analogRead() gives a number from 0 to 1023 for each direction.",
    careful: "The middle is rarely exactly 512. Treat 'close to the middle' as 'not moving' (a dead zone).",
    protip: "Plug it into a second Arduino and send the stick moves to the rover over WiFi."
  },
  resistor: {
    name: "Resistors (1 kΩ)", nick: "The speed bumps",
    what: "They limit how much electricity can flow.",
    why: "They protect LEDs, and two of them make the voltage divider for the Bluetooth module.",
    how: "Coloured stripes tell you the value: brown-black-red = 1 kΩ. Two resistors in a row split the voltage between them, like sharing a pizza.",
    careful: "An LED without a resistor burns out in a flash.",
    protip: "A voltage divider into an analog pin lets the rover measure its own battery level."
  },
  excavator: {
    name: "Tracked excavator kit", nick: "The body",
    what: "A metal chassis with tracks, an arm with a claw, motors, a battery and a remote.",
    why: "It's the strong body that the brain will control.",
    how: "Each DC motor spins when it gets power. Swap its two wires and it spins the other way. That one simple trick is how the rover drives, turns and grabs.",
    careful: "Keep the excavator's original control box safe, so you can always switch back to the remote.",
    protip: "Later you can add wheel encoders, which count how far each track has turned."
  },
  l298n: {
    name: "L298N motor driver", nick: "The muscle amplifier",
    what: "Lets the board's tiny signals control big motors, forwards and backwards.",
    why: "A board pin can safely give about 8 milliamps. A motor wants 1,000 milliamps or more. Connecting a motor straight to the board would burn it out.",
    how: "Inside is an H-bridge: four electronic switches that decide which motor wire gets + and which gets −. The IN pins choose the direction. The EN pin chooses the speed by switching the power on and off very fast (this is called PWM).",
    careful: "The black heatsink can get hot. Never join its 5V pin to the board's 5V pin. Always join its GND to the board's GND.",
    protip: "The TB6612FNG is a smaller driver that stays cooler, if you ever need to save space."
  },
  hc05: {
    name: "HC-05 Bluetooth module", nick: "The radio",
    what: "A wireless link between an Android phone and the board.",
    why: "So you can drive the rover from your phone.",
    how: "Whatever the phone sends arrives at the board like letters typed on a keyboard. F means forward, B means back, and so on.",
    careful: "Its RXD pin listens at 3.3 V, so it needs the resistor divider. iPhones can't connect to it. Unplug the wire on D0 while uploading.",
    protip: "The R4's own built-in Bluetooth LE works with iPhones too. That's a great advanced challenge."
  },
  tcrt: {
    name: "IR line sensor TCRT5000", nick: "The floor eyes",
    what: "Tells the rover whether the floor under it is black or white.",
    why: "Two of them let the rover follow a black tape line by itself.",
    how: "An invisible infrared light shines down. A white floor bounces the light back to the receiver. Black tape swallows it, so nothing comes back.",
    careful: "Bright sunlight confuses it. Keep it about 1 cm above the floor, and tune the blue knob.",
    protip: "With 3 or 5 sensors the rover follows more smoothly and can even spot crossroads."
  },
  esp32cam: {
    name: "ESP32-CAM + programmer", nick: "The eye",
    what: "A tiny computer with a camera that streams live video over WiFi.",
    why: "You can drive the rover while it's out of sight, like a real rescue robot.",
    how: "It has its own brain and runs its own program, separate from the UNO. The small programmer board under it is only needed for uploading code.",
    careful: "It gets warm, and it needs a steady 5 V supply or it keeps restarting.",
    protip: "It can recognise faces and read QR codes. Imagine a rover that follows a QR sign!"
  },
  battery: {
    name: "2 × 18650 cells + holder", nick: "The fuel tank",
    what: "Two rechargeable cells that give 7.4 volts together.",
    why: "They power the brain, the sensors and the camera when the USB cable is unplugged.",
    how: "Each cell gives 3.7 V. Put in a row (in series), the voltages add up: 3.7 + 3.7 = 7.4 V. The board turns that into a steady 5 V for itself.",
    careful: "Switch the holder OFF when you finish playing. Always check + matches +. Never let metal touch both ends of a cell.",
    protip: "A holder with a round DC plug fits straight into the board's power socket. No loose wires!"
  },
  charger: {
    name: "2-slot 18650 charger", nick: "The fuel pump",
    what: "Fills the cells up again, and stops by itself when they're full.",
    why: "The rover's cells run out after a few hours of play.",
    how: "Red light = charging. Green light = full. A full cell measures 4.2 V.",
    careful: "Charge on a hard surface such as a table or tile floor, never on a bed. Don't charge overnight.",
    protip: "A multimeter shows each cell's voltage: 4.2 V is full, 3.0 V is empty."
  },
  tape: {
    name: "Black electrical tape", nick: "The race track",
    what: "Makes the line for the line follower.",
    why: "The rover needs a clear black line on a light floor.",
    how: "Black swallows infrared light and a light floor reflects it, so the sensors can tell them apart.",
    careful: "Make curves gentle at first. Sharp corners are hard.",
    protip: "Build a track with a crossroads and teach the rover to turn left at it."
  }
};

// ---------------------------------------------------------------------
// GLOSSARY - words a first-timer might not know.
// ---------------------------------------------------------------------
const WORDS = {
  "Sketch": "An Arduino program. Every project is one sketch.",
  "Baud": "How fast the board and the laptop talk to each other. 115200 is simply the speed our sketches use. Both sides must be set to the same number, or the messages turn into rubbish characters.",
  "Sketchbook": "The folder where the Arduino IDE keeps your sketches. Ours is the robo-rover folder.",
  "Port": "The name your laptop gives to the USB socket the board is plugged into.",
  "Jumper cap": "A tiny plastic clip that joins two pins on a board. Pull it straight off with your fingers.",
  "Upload": "Sending your sketch from the laptop into the board.",
  "Library": "Ready-made code written by someone else, so you don't have to start from zero.",
  "setup()": "The part of a sketch that runs once, when the board turns on.",
  "loop()": "The part of a sketch that runs again and again, forever.",
  "Pin": "A metal leg on the board that can switch ON/OFF or read a sensor.",
  "5V / GND": "5V is 'plus'. GND (ground) is 'minus'. Electricity needs both to flow.",
  "I2C": "A way for parts to talk using just two wires: SDA (data) and SCL (clock).",
  "Address": "The 'house number' of an I2C part, like 0x3C.",
  "Serial Monitor": "A window in the Arduino IDE where the board can print messages to you.",
  "HEX": "Writing numbers with 0–9 and A–F. 0x3C is 60 in normal numbers.",
  "SPI": "Another way for parts to talk, faster than I2C, using 4 wires.",
  "UID": "The unique ID number burned into an RFID card.",
  "if / else": "How a program makes a choice: IF this is true, do that, ELSE do something else.",
  "Servo angle": "The position a servo turns to, from 0° to 180°.",
  "HIGH / LOW": "ON (5 V) or OFF (0 V) on a digital pin.",
  "H-bridge": "Four switches that let a motor run both ways.",
  "PWM": "Switching power on and off very fast to control speed. More ON time = faster.",
  "Common ground": "Joining every GND together so all parts agree on what 0 volts is.",
  "Pulse": "Running a motor for a short, fixed time, like 250 milliseconds.",
  "Voltage divider": "Two resistors that turn a bigger voltage into a smaller one.",
  "Access point": "A WiFi network that a device creates itself.",
  "IP address": "The address of a device on a network, like 192.168.4.1.",
  "Calibrate": "Adjusting a sensor so it reads correctly in your room.",
  "Autonomous": "Doing a job by itself, without anyone steering."
};

// ---------------------------------------------------------------------
// PROJECTS - in the order you should do them.
//   folder : where the sketch lives (the build copies the code in)
//   wiring : groups of connections, drawn as diagrams
//            conns = [ part pin, goes to, wire colour ]
//            colours: red black yellow green blue orange purple white brown
//   steps  : (optional) custom steps instead of the usual five
// ---------------------------------------------------------------------
const LEVELS = [
  { id: "start", name: "Before you start", blurb: "Get your laptop ready and learn the safety rules. 30 minutes, once." },
  { id: "desk", name: "Level 1 · Desk", blurb: "Meet each part on its own, on the desk, with the ELEGOO kit." },
  { id: "rover", name: "Level 2 · Rover", blurb: "Turn the excavator into a robot that drives, grabs and sees." },
  { id: "you", name: "Level 3 · Your ideas", blurb: "Invent your own projects. This is where engineers are made." }
];

const PROJECTS = [
  // ------------------------------------------------------------- START
  {
    id: "setup", level: "start", num: "A", title: "Set up your laptop", time: "20 min", diff: 1,
    goal: "Install the Arduino IDE, the app you'll write and upload code with.",
    bigIdea: "The Arduino IDE is your workshop: you write code in it, and it sends the code to the board.",
    words: ["Sketch", "Upload", "Library"],
    parts: ["unoR4", "usbc"],
    steps: [
      { title: "Install the Arduino IDE", html: `
        <p>Go to <strong>arduino.cc/en/software</strong>, download <strong>Arduino IDE 2</strong> for your laptop and install it like any other app.</p>
        <p class="note">Ask a grown-up to help if the laptop asks for a password.</p>` },
      { title: "Add the UNO R4 board", html: `
        <ol><li>Open the Arduino IDE.</li>
        <li>Click the <strong>Boards Manager</strong> icon, the second icon on the left edge.</li>
        <li>Type <code>UNO R4</code> in the search box.</li>
        <li>Click <strong>Install</strong> on <strong>Arduino UNO R4 Boards</strong>. Wait for it to finish.</li></ol>
        <p>This teaches the IDE how to speak to your exact board.</p>` },
      { title: "Point the IDE at the project folder", html: `
        <p>This step lets every rover project find its shared helper code.</p>
        <ol><li>Open <strong>File → Preferences</strong> (on a Mac: <strong>Arduino IDE → Settings</strong>).</li>
        <li>Set <strong>Sketchbook location</strong> to the <code>robo-rover</code> folder.</li>
        <li>Click <strong>OK</strong>, then close and reopen the Arduino IDE.</li></ol>
        <p>Now <strong>File → Sketchbook</strong> lists every project.</p>` },
      { title: "Install the libraries", html: `
        <p>Libraries are ready-made code. Click the <strong>Library Manager</strong> icon (third on the left), search each name below and click <strong>Install</strong>. If it asks to install extra libraries too, choose <strong>Install all</strong>.</p>
        <ul><li><code>Adafruit SSD1306</code> for the OLED screen</li>
        <li><code>MFRC522</code> for the RFID reader</li>
        <li><code>Keypad</code> by Mark Stanley</li>
        <li><code>ArduinoGraphics</code> for text on the LED matrix</li>
        <li><code>Servo</code> for the servo motor</li></ul>` },
      { title: "Check everything works", html: `
        <ol><li>Plug the board into the laptop with the USB-C cable. A small light turns on.</li>
        <li>At the top of the IDE, pick <strong>Arduino UNO R4 WiFi</strong> from the board list.</li>
        <li>That's it. Project 01 is your first real upload.</li></ol>
        <p class="note">If the board doesn't show up, try a different USB-C cable. Some cables can only charge.</p>` }
    ],
    doneWhen: "The IDE shows 'Arduino UNO R4 WiFi' at the top while the board is plugged in."
  },
  {
    id: "safety", level: "start", num: "B", title: "Safety rules", time: "10 min", diff: 1,
    goal: "Learn the few rules that keep you, the batteries and the boards safe.",
    bigIdea: "Electronics are safe when you respect three things: batteries, wiring and moving parts.",
    words: ["5V / GND"],
    parts: ["battery", "charger"],
    steps: [
      { title: "Batteries", html: `
        <ul><li>Charge the cells only in the <strong>charger</strong>, on a hard surface such as a table or tile floor. Never on a bed or sofa, and never overnight.</li>
        <li>Match <strong>+</strong> to <strong>+</strong>. A cell put in backwards can get very hot.</li>
        <li><strong>Switch the holder OFF</strong> as soon as you stop playing. Our cells have no protection circuit, and running them completely flat damages them.</li>
        <li>If a cell is dented, swollen, has a torn wrapper or gets hot, stop and tell a grown-up.</li>
        <li>Never let metal (wires, coins, tools) touch both ends of a cell at once.</li></ul>` },
      { title: "Wiring", html: `
        <ul><li><strong>Unplug the USB and switch the battery off before changing any wire.</strong></li>
        <li>All the GNDs must be joined together: board, motor drivers and both batteries. A missing GND is the number one reason robots act strangely.</li>
        <li>The RFID reader runs on <strong>3.3V</strong>, not 5V.</li>
        <li>Never connect 5V straight to GND.</li></ul>` },
      { title: "Moving robot", html: `
        <ul><li>The first time you test motors, put the rover <strong>on a box</strong> so the tracks spin in the air.</li>
        <li>Keep fingers away from the tracks and the claw while it moves.</li>
        <li>Play on the floor, not on a table it could drive off.</li></ul>` }
    ],
    doneWhen: "You can explain the three battery rules to someone else."
  },

  // ------------------------------------------------------------- DESK
  {
    id: "01", level: "desk", num: "01", title: "Hello, LED matrix", time: "10 min", diff: 1,
    folder: "projects/level-1-desk/01-hello-matrix",
    goal: "Make your name scroll across the board's built-in lights.",
    bigIdea: "Code travels from your laptop into the board, and then the board runs it all by itself.",
    words: ["Sketch", "Upload", "setup()", "loop()"],
    parts: ["unoR4", "usbc"],
    wiring: [],
    noWiring: "No wires today! The LED matrix is built into the board.",
    explain: [
      "The two #include lines borrow ready-made code (libraries) for drawing text.",
      "MESSAGE holds the words to show.",
      "setup() switches the LED matrix on, once.",
      "loop() scrolls the message, over and over, forever."
    ],
    change: [["MESSAGE", "Put your own name between the quotes."]],
    doneWhen: "Your name scrolls across the LED matrix.",
    expect: "Board is alive! Look at the LED matrix.",
    tips: [
      ["The upload button does nothing / no port", "Try another USB-C cable and pick the port again under Tools → Port."],
      ["Error: ArduinoGraphics.h: No such file", "Install the ArduinoGraphics library (Setup, step 4)."]
    ],
    challenge: ["Make it scroll faster: change textScrollSpeed(60) to 30.", "Show your best friend's name too."]
  },
  {
    id: "02", level: "desk", num: "02", title: "OLED screen", time: "15 min", diff: 1,
    folder: "projects/level-1-desk/02-oled-hello",
    goal: "Show words and a seconds counter on the tiny screen.",
    bigIdea: "Some parts talk to the board in a language called I2C, using just two wires.",
    words: ["I2C", "Address", "5V / GND"],
    parts: ["unoR4", "oled", "jumpers"],
    wiring: [{ label: "OLED screen", part: "oled", conns: [
      ["GND", "GND", "black"], ["VCC", "5V", "red"], ["SCL", "SCL", "yellow"], ["SDA", "SDA", "green"]] }],
    wireNote: "SCL and SDA are the two pins at the top-left of the board, next to AREF.",
    explain: [
      "Adafruit_SSD1306 is a library that knows how to draw on this screen.",
      "display.begin(..., 0x3C) says hello to the screen at its address, 0x3C.",
      "Each time round loop(), we clear the screen, write the words, then show it with display.display().",
      "millis() / 1000 is how many seconds since the board woke up."
    ],
    change: [["\"ROVER\"", "Change it to your rover's name (short names fit best)."]],
    doneWhen: "The screen shows ROVER and the seconds counting up.",
    expect: "(nothing, unless the screen isn't found)",
    tips: [
      ["Serial Monitor says 'OLED not found'", "SDA and SCL are probably swapped. Swap the two wires."],
      ["Still black", "Some screens use address 0x3D. Change 0x3C to 0x3D in the code."]
    ],
    challenge: ["Draw a smiley face with display.drawCircle().", "Show a countdown from 10 to 0."]
  },
  {
    id: "03", level: "desk", num: "03", title: "Distance meter", time: "20 min", diff: 2,
    folder: "projects/level-1-desk/03-distance-meter",
    goal: "Measure distance with sound and show it on the screen.",
    bigIdea: "Sensors turn the real world into numbers that a program can use.",
    words: ["Pin", "Serial Monitor"],
    parts: ["unoR4", "hcsr04", "oled", "breadboard", "jumpers"],
    wiring: [
      { label: "Ultrasonic sensor", part: "hcsr04", conns: [
        ["VCC", "5V", "red"], ["Trig", "D2", "yellow"], ["Echo", "D3", "green"], ["GND", "GND", "black"]] },
      { label: "OLED screen", part: "oled", conns: [
        ["GND", "GND", "black"], ["VCC", "5V", "red"], ["SCL", "SCL", "blue"], ["SDA", "SDA", "purple"]] }
    ],
    wireNote: "Both parts need 5V and GND. Use the breadboard's red (+) and blue (−) lines to share them.",
    explain: [
      "readCm() makes the sensor shout (Trig goes HIGH for 10 microseconds).",
      "pulseIn() times how long the echo takes to come back.",
      "Dividing that time by 58 turns it into centimetres.",
      "The bar at the bottom of the screen grows as things get closer."
    ],
    change: [],
    doneWhen: "It shows the right distance to a wall. Check it with a ruler!",
    expect: "Distance: 42 cm\nDistance: 41 cm",
    tips: [
      ["Always shows ---", "Trig and Echo are swapped, or the sensor isn't getting 5V."],
      ["Numbers jump around", "Point it at a flat, hard surface. Soft things swallow the sound."]
    ],
    challenge: ["Parking sensor: buzzer + on D8, and beep faster as things get closer: tone(8, 1000, 50)."],
    protip: "This exact code becomes the rover's eyes in project 16."
  },
  {
    id: "04", level: "desk", num: "04", title: "RFID reader", time: "20 min", diff: 2,
    folder: "projects/level-1-desk/04-rfid-reader",
    goal: "Read the secret ID number of your card and key-tag.",
    bigIdea: "Every RFID card has its own unique ID, like a fingerprint.",
    words: ["SPI", "UID", "HEX"],
    parts: ["unoR4", "rc522", "jumpers"],
    wiring: [{ label: "RFID reader", part: "rc522", conns: [
      ["SDA", "D10", "yellow"], ["SCK", "D13", "green"], ["MOSI", "D11", "blue"], ["MISO", "D12", "purple"],
      ["RST", "D9", "white"], ["GND", "GND", "black"], ["3.3V", "3.3V", "orange"]] }],
    wireNote: "Use 3.3V, NOT 5V. Leave the IRQ pin unconnected.",
    explain: [
      "SPI.begin() starts the 4-wire language the reader uses.",
      "PICC_IsNewCardPresent() asks: is a card close by?",
      "The for-loop prints each byte of the card's ID in HEX.",
      "PICC_HaltA() tells the card to be quiet until it's taken away."
    ],
    change: [],
    doneWhen: "You've written the IDs of both your card and your key-tag in a notebook.",
    expect: "Hold a card or key-tag near the reader...\nCard ID: 93 4F 2A 1C",
    tips: [
      ["Nothing happens", "Check all 7 wires. Hold the card flat, about 1 cm from the reader."],
      ["Garbled text", "Set the Serial Monitor speed to 115200."]
    ],
    challenge: ["Print 'Welcome, <your name>!' when YOUR card is scanned, and 'Access denied' for any other card."]
  },
  {
    id: "05", level: "desk", num: "05", title: "Keypad safe", time: "30 min", diff: 2,
    folder: "projects/level-1-desk/05-keypad-safe",
    goal: "Type a secret PIN to open a servo latch. A wrong PIN gets an angry beep.",
    bigIdea: "Programs make decisions with if / else.",
    words: ["if / else", "Servo angle"],
    parts: ["unoR4", "keypad", "servo", "buzzer", "breadboard", "jumpers"],
    wiring: [
      { label: "Keypad (keys facing you, left to right)", part: "keypad", conns: [
        ["Row 1", "D9", "brown"], ["Row 2", "D8", "red"], ["Row 3", "D7", "orange"], ["Row 4", "D6", "yellow"],
        ["Col 1", "D5", "green"], ["Col 2", "D4", "blue"], ["Col 3", "D3", "purple"], ["Col 4", "D2", "white"]] },
      { label: "Servo latch", part: "servo", conns: [
        ["Brown", "GND", "black"], ["Red", "5V", "red"], ["Orange", "A0", "orange"]] },
      { label: "Buzzer", part: "buzzer", conns: [["+", "A1", "yellow"], ["−", "GND", "black"]] }
    ],
    explain: [
      "SECRET_PIN is the code that opens the safe.",
      "keypad.getKey() tells us which key was pressed, if any.",
      "if the key is #, we compare what you typed with SECRET_PIN.",
      "Correct → latch.write(90) turns the servo to open. Wrong → a long beep."
    ],
    change: [["SECRET_PIN", "Choose your own secret code (digits only)."]],
    doneWhen: "The right PIN opens the latch, and a wrong PIN makes the angry beep.",
    expect: "Safe is LOCKED. Type the PIN and press #\n****Correct! Opening...",
    tips: [
      ["Wrong keys appear", "The ribbon is plugged in backwards. Flip all 8 wires around."],
      ["The board resets when the servo moves", "Use a good USB cable, or power the servo from the breadboard's 5V line."]
    ],
    challenge: ["After 3 wrong tries, lock the keypad for 30 seconds.", "Build a cardboard box around it: a real safe!"]
  },
  {
    id: "06", level: "desk", num: "06", title: "Room intruder alarm", time: "20 min", diff: 1,
    folder: "projects/level-1-desk/06-pir-room-alarm",
    goal: "Sound an alarm and flash a warning when someone walks into your room.",
    bigIdea: "Sensors can keep watch while you're away.",
    words: ["HIGH / LOW"],
    parts: ["unoR4", "pir", "buzzer", "jumpers"],
    wiring: [
      { label: "PIR sensor", part: "pir", conns: [["VCC", "5V", "red"], ["OUT", "D2", "yellow"], ["GND", "GND", "black"]] },
      { label: "Buzzer", part: "buzzer", conns: [["+", "D8", "green"], ["−", "GND", "black"]] }
    ],
    explain: [
      "alertFrame is a picture of a big '!' drawn with 1s (LED on) and 0s (LED off).",
      "setup() waits 30 seconds so the PIR can settle.",
      "When the PIR says HIGH, we flash the '!' and beep 5 times."
    ],
    change: [],
    doneWhen: "It catches someone walking into your room.",
    expect: "Warming up the PIR sensor (30 s)...\nAlarm ARMED.\nINTRUDER!",
    tips: [["It goes off all the time", "Turn the sensitivity knob down, and keep it away from heaters and sunny windows."]],
    challenge: ["Combine with project 04: the alarm stays quiet if YOUR card was scanned first."]
  },

  // ------------------------------------------------------------- ROVER
  {
    id: "10", level: "rover", num: "10", title: "Explore the excavator", time: "1–2 hours", diff: 1,
    goal: "Build the excavator, play with it, then find out which wire moves which motor.",
    bigIdea: "A DC motor changes direction when you swap its two wires.",
    words: ["5V / GND"],
    parts: ["excavator"],
    steps: [
      { title: "Build it and play", html: `
        <p>Build the excavator exactly as its own manual says, and drive it with its remote. Get to know it: how fast it is, how far the arm reaches, what the claw can grab.</p>
        <p class="note">Take your time. Knowing your machine well makes the next projects much easier.</p>` },
      { title: "Photograph and label", html: `
        <ol><li>Take a clear photo of how the wires plug into the excavator's control box. <strong>Keep the box</strong>, so you can always switch back.</li>
        <li>Put a strip of tape on each motor's wire pair and write its job: <code>LEFT TRACK</code>, <code>RIGHT TRACK</code>, <code>BASE</code>, <code>BOOM</code>, <code>CLAW</code>.</li>
        <li>If there's one more motor (the stick), label it <code>STICK</code>.</li></ol>` },
      { title: "The battery test (with a grown-up)", html: `
        <ol><li>Unplug one motor from the control box.</li>
        <li>Touch its two wires to the excavator battery's + and − for <strong>one second</strong>. Note which way it moves.</li>
        <li>Swap the two wires and touch again. It moves the other way!</li></ol>
        <p>That swap is exactly what the L298N motor driver will do for us electronically, so the Arduino can pick the direction.</p>
        <p class="note">Found a 4th arm motor? Leave it unplugged for now. All the board's pins are already used.</p>` }
    ],
    doneWhen: "Every motor wire is labelled, and you know which way each one turns."
  },
  {
    id: "11", level: "rover", num: "11", title: "Track test", time: "45 min", diff: 2,
    folder: "projects/level-2-rover/11-track-test",
    goal: "Connect the tracks to the brain and check they turn the right way.",
    bigIdea: "A motor driver is a remote-controlled switch for big currents.",
    words: ["H-bridge", "PWM", "Common ground"],
    parts: ["unoR4", "l298n", "excavator", "battery", "jumpers"],
    wiring: [
      { label: "L298N #1 (tracks)", part: "l298n", conns: [
        ["IN1", "D4", "yellow"], ["ENA", "D5", "orange"], ["ENB", "D6", "purple"], ["IN2", "D7", "green"],
        ["IN3", "D8", "blue"], ["IN4", "D9", "white"], ["GND", "GND", "black"]] },
      { label: "L298N #1 power and motors", part: "l298n", target: "Excavator", conns: [
        ["+12V", "Battery +", "red"], ["GND", "Battery −", "black"],
        ["OUT1 + OUT2", "Left track motor", "green"], ["OUT3 + OUT4", "Right track motor", "blue"]] },
      { label: "Brain power", part: "battery", conns: [["Red wire (+)", "VIN", "red"], ["Black wire (−)", "GND", "black"]] }
    ],
    wireNote: "Pull the two little jumper caps off ENA and ENB first. Keep the 5V jumper cap ON.",
    explain: [
      "#include <RoverKit.h> loads our rover helper. It knows every pin.",
      "rover.tracks.forward(180) drives both tracks forward at speed 180 (out of 255).",
      "spinLeft() runs the left track backwards and the right one forwards, so the rover turns on the spot.",
      "step() prints what should happen, waits 1.5 seconds, then stops."
    ],
    change: [["setReversed", "If a track goes the wrong way, remove the // in front of its setReversed(true) line."]],
    doneWhen: "With the rover on a box: forward really is forward, and spin-left really turns left.",
    expect: "FORWARD (both tracks push the rover ahead)\nBACKWARD\nSPIN LEFT (left back, right forward)",
    tips: [
      ["Motors hum but don't turn", "Charge the excavator battery, or raise the speed to 220."],
      ["Board restarts when motors start", "A GND is missing. Every GND must be joined together."],
      ["RoverKit.h: No such file", "Set the Sketchbook location to the robo-rover folder (Setup, step 3)."]
    ],
    challenge: ["Drive in a square: forward, turn, forward, turn...", "Find the speed number that turns exactly 90°."],
    protip: "Every rover project uses RoverKit, so a fix here (like setReversed) needs to go into each rover sketch."
  },
  {
    id: "12", level: "rover", num: "12", title: "Arm test", time: "45 min", diff: 2,
    folder: "projects/level-2-rover/12-arm-test",
    goal: "Move the arm and the claw from your keyboard.",
    bigIdea: "Without a position sensor, we move the arm in small steps of time.",
    words: ["Pulse"],
    parts: ["l298n", "excavator", "jumpers"],
    wiring: [
      { label: "L298N #2 (base + boom)", part: "l298n", conns: [
        ["IN1", "D10", "yellow"], ["IN2", "D11", "green"], ["IN3", "D12", "blue"], ["IN4", "D13", "purple"], ["GND", "GND", "black"]] },
      { label: "L298N #3 (claw)", part: "l298n", conns: [["IN1", "A0", "orange"], ["IN2", "A1", "white"], ["GND", "GND", "black"]] },
      { label: "Arm motors", part: "l298n", target: "Excavator", conns: [
        ["#2 OUT1 + OUT2", "Base motor", "yellow"], ["#2 OUT3 + OUT4", "Boom motor", "blue"],
        ["#3 OUT1 + OUT2", "Claw motor", "orange"], ["#2, #3 +12V", "Battery +", "red"], ["#2, #3 GND", "Battery −", "black"]] }
    ],
    wireNote: "On L298N #2 and #3, leave the ENA and ENB jumper caps ON. The arm always runs at full power.",
    explain: [
      "Serial.read() reads one letter you typed in the Serial Monitor.",
      "switch (c) picks what to do for each letter.",
      "pulse(+1, 250) runs a motor one way for 250 milliseconds, then stops."
    ],
    change: [["PULSE_MS", "Bigger = each key press moves further."]],
    doneWhen: "You can pick up a matchbox using only the keyboard.",
    expect: "Arm test ready: q/a base, w/s boom, e/d claw, x stop\nboom up\nclaw close",
    tips: [["A motor goes the opposite way", "Remove the // in front of its setReversed(true) line."]],
    challenge: ["Count how many pulses lift the boom from bottom to top. Write it down!", "Make the 'r' key run a full pick-up move automatically."]
  },
  {
    id: "13", level: "rover", num: "13", title: "Bluetooth drive", time: "30 min", diff: 3,
    folder: "projects/level-2-rover/13-bluetooth-drive",
    goal: "Drive the rover from an Android phone.",
    bigIdea: "Wireless messages are just letters flying through the air.",
    words: ["Voltage divider"],
    parts: ["hc05", "resistor", "jumpers"],
    wiring: [{ label: "HC-05 Bluetooth", part: "hc05", conns: [
      ["VCC", "5V", "red"], ["GND", "GND", "black"], ["TXD", "D0 (RX)", "green"], ["RXD", "D1 via divider", "yellow"]] }],
    wireNote: "The divider: D1 → 1 kΩ resistor → a breadboard row. That row → HC-05 RXD. The same row → two 1 kΩ resistors in a row → GND. This turns 5 V into about 3.3 V.",
    explain: [
      "Serial1 is the board's second serial port, on pins D0 and D1.",
      "Each letter from the app runs one command: F = forward, S = stop...",
      "Digits 0–9 set the speed."
    ],
    change: [["FAILSAFE_MS", "Set to 1000 if your app keeps sending while you hold a button. The rover then stops by itself if the phone disconnects."]],
    doneWhen: "You can drive around a chair and back.",
    expect: "Waiting for Bluetooth commands...\nFFFFSLLLS",
    tips: [
      ["Upload fails", "Unplug the wire on D0, upload, then plug it back in."],
      ["The app can't connect", "Pair the HC-05 in Android's Bluetooth settings first (PIN 1234)."],
      ["iPhone?", "iPhones can't talk to the HC-05. Use project 14 instead."]
    ],
    challenge: ["The app has spare buttons: make two of them turn the arm's base."]
  },
  {
    id: "14", level: "rover", num: "14", title: "WiFi drive", time: "30 min", diff: 3,
    folder: "projects/level-2-rover/14-wifi-drive",
    goal: "Drive and use the arm from ANY phone's web browser.",
    bigIdea: "The rover can make its own WiFi network and serve its own web page.",
    words: ["Access point", "IP address"],
    parts: ["unoR4"],
    wiring: [],
    noWiring: "No new wires. This uses the tracks and arm you wired in projects 11 and 12.",
    explain: [
      "WiFi.beginAP() creates a WiFi network called RoboRover.",
      "PAGE is the web page your phone shows, written in HTML.",
      "When you hold a button, the phone sends a letter 5 times a second.",
      "If no letter arrives for 0.6 seconds, the rover stops by itself (the failsafe)."
    ],
    change: [["AP_PASS", "Choose your own WiFi password (8 characters or more)."]],
    doneWhen: "You drive, lift and grab using only your phone.",
    expect: "Join WiFi 'RoboRover' and open http://192.168.4.1",
    tips: [
      ["The page won't open", "Type http://192.168.4.1 exactly. Turn off mobile data for a moment."],
      ["Can't see the RoboRover WiFi", "Wait 10 seconds after switching on, then look again."]
    ],
    challenge: ["Change the button colours in PAGE.", "Add a 'Dance' button that runs a little dance routine."]
  },
  {
    id: "15", level: "rover", num: "15", title: "Line follower", time: "45 min", diff: 3,
    folder: "projects/level-2-rover/15-line-follower",
    goal: "The rover follows a black tape line all by itself.",
    bigIdea: "Robots can do clever things by following simple rules very fast.",
    words: ["Calibrate", "Autonomous"],
    parts: ["tcrt", "tape", "jumpers"],
    wiring: [
      { label: "Left IR sensor", part: "tcrt", conns: [["VCC", "5V", "red"], ["GND", "GND", "black"], ["D0", "A2", "yellow"]] },
      { label: "Right IR sensor", part: "tcrt", conns: [["VCC", "5V", "red"], ["GND", "GND", "black"], ["D0", "A3", "green"]] }
    ],
    wireNote: "Mount both sensors at the front, pointing down, about 1 cm above the floor and 3 cm apart. The tape runs between them.",
    explain: [
      "Neither sensor sees black → the line is between them → go straight.",
      "Left sensor sees black → the line drifted left → turn left.",
      "Right sensor sees black → turn right.",
      "Both see black → the finish line → stop."
    ],
    change: [["TEST_SENSORS", "Leave it true while tuning the sensors. Change it to false to drive."], ["SPEED", "Start slow (150). Go faster once it works."]],
    doneWhen: "It finishes one whole lap without help.",
    expect: "Sensor test mode\nleft: floor   right: floor\nleft: LINE    right: floor",
    tips: [
      ["Shows LINE on the white floor", "Turn the blue knob, or change IR_ON_LINE to LOW in RoverKit.h."],
      ["Spins in circles", "Left and right sensors are swapped. Swap A2 and A3."]
    ],
    challenge: ["Stop when something blocks the line (add the ultrasonic sensor!)."]
  },
  {
    id: "16", level: "rover", num: "16", title: "Obstacle avoider", time: "30 min", diff: 2,
    folder: "projects/level-2-rover/16-obstacle-avoider",
    goal: "The rover explores the room by itself and never crashes.",
    bigIdea: "Sense → think → act, again and again. That loop is how every robot works.",
    words: ["Autonomous"],
    parts: ["hcsr04", "jumpers"],
    wiring: [{ label: "Ultrasonic sensor (front of rover)", part: "hcsr04", conns: [
      ["VCC", "5V", "red"], ["Trig", "D2", "yellow"], ["Echo", "D3", "green"], ["GND", "GND", "black"]] }],
    explain: [
      "rover.distanceCm() measures how far the nearest wall is.",
      "Further than SAFE_CM → drive forward.",
      "Closer → stop, reverse, spin a random way, then try again."
    ],
    change: [["SAFE_CM", "How close is too close? Try 20–40."]],
    doneWhen: "It explores the room for 2 minutes without bumping into anything.",
    expect: "Exploring in 3 seconds...\n87 cm\n24 cm",
    tips: [["It crashes into chair legs", "Thin things are hard to see. Raise SAFE_CM or slow down."]],
    challenge: ["Look both ways before turning, and choose the clearer side."]
  },
  {
    id: "17", level: "rover", num: "17", title: "Camera eye", time: "1 hour", diff: 3,
    goal: "Stream live video from the rover to your phone.",
    bigIdea: "A robot can have more than one brain, each doing its own job.",
    words: ["IP address"],
    parts: ["esp32cam"],
    steps: [
      { title: "Teach the IDE about the ESP32", html: `
        <ol><li>Open <strong>Settings</strong> and paste this into <strong>Additional boards manager URLs</strong>:<br><code>https://espressif.github.io/arduino-esp32/package_esp32_index.json</code></li>
        <li>Open the <strong>Boards Manager</strong>, search <code>esp32</code> and install <strong>esp32 by Espressif Systems</strong>.</li>
        <li>Push the camera board onto the programmer board and plug it in with a micro-USB cable.</li>
        <li>Pick the board <strong>AI Thinker ESP32-CAM</strong>.</li></ol>` },
      { title: "Upload the camera code", html: `
        <ol><li>Open <strong>File → Examples → ESP32 → Camera → CameraWebServer</strong>.</li>
        <li>Make sure only the line <code>#define CAMERA_MODEL_AI_THINKER</code> has no <code>//</code> in front. Put <code>//</code> in front of every other <code>CAMERA_MODEL</code> line.</li>
        <li>Type your home WiFi name and password into <code>ssid</code> and <code>password</code>.</li>
        <li>Upload. Open the Serial Monitor at 115200 and press the <strong>RST</strong> button.</li>
        <li>It prints an address like <code>http://192.168.1.23</code>. Open it on your phone (on the same home WiFi) and press <strong>Start Stream</strong>.</li></ol>
        <p class="note">Upload fails? Hold the IO0 button, press RST, let go of IO0, and upload again.</p>` },
      { title: "Put it on the rover", html: `
        <ol><li>Take the camera off the programmer board.</li>
        <li>Wire camera <strong>5V</strong> → board <strong>5V</strong>, and <strong>GND</strong> → <strong>GND</strong>.</li>
        <li>Fix it at the front, facing forward. Double-sided tape works well.</li></ol>
        <p class="note">The camera joins your home WiFi, but project 14 makes its own RoboRover WiFi. Making both use the same network is a great challenge. Hint: WiFi.begin(ssid, pass).</p>` }
    ],
    doneWhen: "You can drive the rover using only the video on your phone.",
    challenge: ["Put the camera on the SG90 servo so it can look around."]
  },

  // ------------------------------------------------------------- YOU
  {
    id: "make", level: "you", num: "20+", title: "Make your own project", time: "your call", diff: 2,
    goal: "Turn your own idea into a new project, and add it to this tutorial.",
    bigIdea: "Engineers don't only follow instructions. They write new ones.",
    words: ["Sketch", "Library"],
    parts: [],
    steps: [
      { title: "Pick an idea", html: `
        <p>Start small. Here are some ideas, easiest first:</p>
        <ul><li>Parking sensor that beeps faster as walls get closer</li>
        <li>RFID ignition key: the rover only drives after your card is scanned</li>
        <li>OLED dashboard showing distance and speed</li>
        <li>"Look both ways" obstacle avoider with the servo</li>
        <li>Record and replay arm moves</li>
        <li>Night patrol: the PIR spots movement, the rover drives there</li>
        <li>Tilt-to-drive with the GY-6500 motion sensor</li></ul>` },
      { title: "Create the sketch", html: `
        <ol><li>Copy the folder <code>projects/template</code>.</li>
        <li>Paste it into a level folder, and rename both the folder and the <code>.ino</code> file inside to the same name, for example <code>projects/level-3-ideas/20-parking-sensor/20-parking-sensor.ino</code>.</li>
        <li>Fill in the comment box at the top: goal, parts, wiring.</li>
        <li>Rover projects start with <code>#include &lt;RoverKit.h&gt;</code> and never type motor pin numbers themselves.</li></ol>` },
      { title: "Add it to this tutorial", html: `
        <ol><li>Open <code>tutorial/src/data.js</code>.</li>
        <li>Copy a whole project entry (from <code>{</code> to <code>},</code>), paste it near the end, and change the words.</li>
        <li>Run <code>python3 tutorial/build.py</code> in the robo-rover folder.</li>
        <li>Refresh the tutorial page. Your project is on the map!</li></ol>` }
    ],
    doneWhen: "Your own project shows up on the project map."
  }
];

// ---------------------------------------------------------------------
// SHOPPING LIST - prices from robu.in search snapshots; check live.
// ---------------------------------------------------------------------
const SHOP = {
  kits: [
    ["ELEGOO UNO R4 WiFi starter kit", "US (friend)", "$46", "The brain + every desk part + lesson PDFs"],
    ["Tracked excavator kit", "US (friend)", "$64", "Metal body, tracks, arm, claw, motors, battery"]
  ],
  robu: [
    ["ESP32-CAM with OV2640 camera", 1, "₹472–799"],
    ["ESP32-CAM-MB USB programmer", 1, "₹119"],
    ["HC-05 Bluetooth module", 1, "≈ ₹250"],
    ["L298N motor driver", 3, "₹393"],
    ["TCRT5000 IR line sensor", 2, "₹68"],
    ["2 × 18650 holder with switch", 1, "₹59"],
    ["2-slot 18650 charger", 1, "₹331"]
  ],
  cells: [["18650 cells, 2500 mAh, BIS-marked (or Molicel P26A / Samsung 25R)", 2, "≈ ₹500–1,180"]],
  spares: [
    ["Female–female jumper wires, 20 cm (40)", 2, "₹49 each", "Every module has pins, so the rover needs lots of these."],
    ["Male–female jumper wires, 20 cm (40)", 1, "≈ ₹49", "From breadboard holes to module pins."],
    ["Mini 170-hole breadboard", 2, "≈ ₹40 each", "Stick one on the rover as a 5V / GND sharing hub."],
    ["Digital multimeter (DT830D or similar)", 1, "≈ ₹250–350", "The best debugging tool: checks battery voltage and finds broken wires."],
    ["Spare HC-SR04 ultrasonic sensor", 1, "≈ ₹60–80", "The front sensor takes the crashes."],
    ["Spare SG90 servo", 1, "₹83–99", "Plastic gears strip if forced."],
    ["Spare L298N motor driver", 1, "₹131", "If one burns out, the rover keeps going."],
    ["Spare TCRT5000 line sensor", 1, "₹34", "Cheap and easy to snap off."],
    ["2.1 mm DC plug with wires", 1, "≈ ₹20–30", "Battery holder → the board's round power socket. No loose wires in VIN."],
    ["Zip ties (100) + double-sided foam tape", 1, "≈ ₹120", "To mount the boards and tidy the wires on the rover."],
    ["Heat-shrink tubing assortment", 1, "≈ ₹100", "Covers bare joints so nothing shorts."],
    ["Precision screwdriver set", 1, "≈ ₹150–250", "For the L298N's screw terminals."]
  ]
};
