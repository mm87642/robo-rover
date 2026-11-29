// =====================================================================
//  Robo Rover tutorial - CONTENT
//  Everything the tutorial says lives in this file.
//  To add a project: copy one entry in PROJECTS, change it, then run
//      python3 tutorial/build.py
//  (see the "Make your own" page in the tutorial for the full steps).
//
//  VOICE: write the way a friendly teacher talks. Say "you" and "we",
//  use everyday comparisons, keep sentences short.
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
    what: "A tiny computer. It runs the program you write, and it's the boss of everything else on the table.",
    why: "Take the brain away and the rover is just a toy on a remote. Put it in, and the rover can decide things for itself: stop at a wall, follow a line, open a safe.",
    how: "Your program is a to-do list. The part called setup() gets done once. The part called loop() gets done again and again, thousands of times a second. See the rows of metal holes along the edges? Those are the pins, the brain's hands. Each one can switch something on or off, or feel what a sensor is saying.",
    careful: "Pins like 5 volts and no more. And never join 5V straight to GND. That's a short circuit, and it can kill the board in a blink.",
    protip: "There's a second chip hiding on this board that does the WiFi and Bluetooth. And that grid of red LEDs can be the rover's face. Happy when driving, scared when it spots a wall!"
  },
  usbc: {
    name: "USB-C cable", nick: "The lifeline",
    what: "The cable between your laptop and the board. It carries power one way and your programs the other.",
    why: "It's the only road your code can take to get into the brain.",
    how: "It looks just like a phone charger cable. The difference is inside: extra wires that carry data.",
    careful: "Here's a trap that catches everyone once: some cables can only charge. If the laptop can't find the board, swap the cable before you blame anything else.",
    protip: "Unplug the cable and the board still remembers your program. On the rover, the batteries take over and off it goes."
  },
  breadboard: {
    name: "Breadboard", nick: "The test bench",
    what: "A plastic block full of holes that lets you connect parts just by pushing them in.",
    why: "No soldering, no glue. Got a wire in the wrong place? Pull it out and try again. It's a playground for circuits.",
    how: "The secret is underneath: little metal strips join the holes in groups. Each short row of 5 holes is joined together. The two long lines down each side (red + and blue −) are joined all the way along. They're for sharing power.",
    careful: "Two legs in the same row of 5 are connected, whether you meant it or not. If something acts weird, check your rows first.",
    protip: "Stick a mini breadboard on top of the rover. It makes a handy place where lots of parts can share 5V and GND."
  },
  jumpers: {
    name: "Jumper wires", nick: "The roads",
    what: "Short wires with a ready-made plug on each end.",
    why: "Electricity needs a road to travel on. These are the roads between your parts.",
    how: "Look at the ends. A pin sticking out is called male. A little socket is called female. Most modules have pins, so they need the socket kind.",
    careful: "Pick a colour code and stick to it: red for 5V, black for GND. When you have 20 wires on the rover, you'll thank yourself.",
    protip: "On the rover, wrap a bit of tape round each wire and write where it goes. Future-you will love present-you for it."
  },
  oled: {
    name: "0.96\" OLED screen", nick: "The dashboard",
    what: "A tiny screen, about the size of a postage stamp, made of 128 × 64 glowing dots.",
    why: "The rover can tell you things without the laptop: how far the wall is, how fast it's going, or just \"Hello!\"",
    how: "It chats with the board in a language called I2C, which needs only two wires. One (SDA) carries the message. The other (SCL) keeps the beat, like a drummer. Every I2C part has an address, like a house number. This screen usually lives at 0x3C.",
    careful: "Don't leave the same picture on it for days on end. The dots that stay lit get tired and dim.",
    protip: "Lots of I2C parts can share those same two wires, as long as each has its own address. More sensors later, no more pins needed!"
  },
  hcsr04: {
    name: "Ultrasonic sensor HC-SR04", nick: "The bat ears",
    what: "A sensor that measures how far away something is, from 2 cm up to about 4 metres.",
    why: "It's how the rover notices a wall before it crashes into it.",
    how: "Ever shouted in a big hall and heard the echo? Same trick. One silver circle makes a click too high-pitched for you to hear. The other listens for the echo. The longer the echo takes, the further away the wall is. Bats and dolphins find their way exactly like this.",
    careful: "It gets fooled by soft things. Curtains and sofas swallow the sound, and a thin chair leg may not send any echo back.",
    protip: "Sit it on a servo and the rover can turn its head, looking left and right before it decides where to go."
  },
  rc522: {
    name: "RFID reader + card", nick: "The key scanner",
    what: "A reader that picks up the secret ID number of a card or key-tag, without even touching it.",
    why: "It can be the ignition key for your rover, or the key to your safe. No card, no entry!",
    how: "Here's the clever bit: the card has no battery. The reader makes an invisible magnetic field, and that field powers a tiny chip inside the card for a moment. The chip wakes up and says its ID. Metro cards and office passes work the very same way.",
    careful: "This part is fussy about power. It wants 3.3 volts. Give it 5V and you could damage it.",
    protip: "The card can remember a little bit of data too. Your name, say, or your high score."
  },
  keypad: {
    name: "4×4 keypad", nick: "The code pad",
    what: "Sixteen buttons: the digits, the letters A to D, a star and a hash.",
    why: "For typing secret PINs. Or for picking what the rover does: A for line-following, B for exploring...",
    how: "Sixteen buttons, but only eight wires. How? The buttons sit in a grid of 4 rows and 4 columns. Pressing one joins its row to its column. The board checks each row in turn, very fast, to spot which one you pressed.",
    careful: "It's a thin sticker, really. Don't crease the ribbon cable sharply or the tiny wires inside will snap.",
    protip: "Build a menu: press A, B, C or D to switch the rover between its different tricks."
  },
  servo: {
    name: "SG90 servo", nick: "The precise turner",
    what: "A small motor that doesn't spin round and round. It turns to an exact angle and stays there.",
    why: "It's the latch on your safe. Later it becomes the rover's neck, turning the camera or the distance sensor.",
    how: "Normal motors just spin. A servo is smarter: inside, next to the motor and some gears, is a sensor that always knows which way the arm is pointing. You say \"90 degrees\" and it goes there and holds. Its three wires: brown is GND, red is 5V, orange is the signal.",
    careful: "Never twist the arm by hand. The gears inside are tiny and plastic, and they strip easily. It's also not strong: think paperclips, not bricks.",
    protip: "When you need real muscle, the MG996R is its big brother with metal gears."
  },
  buzzer: {
    name: "Active buzzer", nick: "The voice",
    what: "Give it power and it beeps. That's it. Wonderfully simple.",
    why: "It's how the rover says \"got it\", \"wrong PIN!\" or \"INTRUDER!\"",
    how: "It has a tiny noise-maker built in, so all the board has to do is switch it on. Your kit also has a passive buzzer, which looks the same but can play different notes with the tone() command.",
    careful: "It has a plus side. The longer leg is +, and that's the one that goes to the Arduino pin.",
    protip: "Use the passive buzzer to play a little start-up tune when the rover wakes up."
  },
  pir: {
    name: "PIR motion sensor HC-SR501", nick: "The heat detector",
    what: "It notices when something warm moves in front of it. A person, a dog, your little brother.",
    why: "It's the heart of your room alarm. Later, it can make the rover wake up when someone walks in.",
    how: "Everything warm glows with a kind of light your eyes can't see, called infrared. The white dome is a lens that splits the room into slices. When a warm thing moves from one slice to the next, the sensor shouts HIGH.",
    careful: "It needs half a minute to calm down after you switch it on. The two orange knobs are for tuning: one sets how sensitive it is, the other how long it stays on.",
    protip: "Let it be the rover's doorbell: the rover sleeps to save battery, and wakes when someone comes near."
  },
  joystick: {
    name: "Joystick module", nick: "The thumbstick",
    what: "The same stick you find on a game controller. Push it around, or click it down.",
    why: "We don't use it in the first projects. Keep it safe: one day you can build your own handheld remote with it.",
    how: "Inside are two little knobs, one for left-right and one for up-down. The board reads each as a number from 0 to 1023. Stick in the middle? About 512.",
    careful: "The middle is never exactly 512. Treat anything near the middle as \"not moving\", or your rover will creep along on its own. That safe zone is called a dead zone.",
    protip: "Plug it into a second Arduino and send the stick positions to the rover over WiFi. A real remote, made by you."
  },
  resistor: {
    name: "Resistors (1 kΩ)", nick: "The speed bumps",
    what: "Tiny parts that slow electricity down.",
    why: "Some parts are delicate. Resistors protect LEDs from burning out, and two of them together make a gentler voltage for the Bluetooth module.",
    how: "The coloured stripes are a code for how strong the speed bump is. Brown, black, red means 1 kΩ. And here's a neat trick: two resistors in a row share the voltage between them, like two friends splitting a pizza.",
    careful: "An LED with no resistor shines very brightly for about one second. Then it's gone forever.",
    protip: "That pizza-splitting trick, sent into an analog pin, lets the rover measure its own battery level."
  },
  excavator: {
    name: "Tracked excavator kit", nick: "The body",
    what: "A metal body on tracks, with an arm, a claw, motors, a battery and a remote control.",
    why: "A brain needs a body! This one is strong, and it can drive over carpet and pick things up.",
    how: "Each motor spins when electricity flows through it. Now the magic: swap its two wires and it spins the other way. That one idea is how the rover drives forwards, backwards, turns and grabs.",
    careful: "Keep the excavator's own control box somewhere safe. Any time you want the remote back, you can plug it in again.",
    protip: "One day you could add wheel encoders: little counters that tell the brain exactly how far each track has turned."
  },
  l298n: {
    name: "L298N motor driver", nick: "The muscle amplifier",
    what: "A go-between that lets the tiny brain control big, hungry motors.",
    why: "Here's the problem: a board pin can give about 8 milliamps. A motor wants 1,000 or more. Connect a motor straight to a pin and the pin burns out. The driver takes the brain's whisper and turns it into a shout.",
    how: "Inside is a clever ring of four switches called an H-bridge. Flip them one way and the motor gets + on its left wire. Flip them the other way and + goes to the right wire, so the motor reverses. The IN pins pick the direction. The EN pin sets the speed by flicking the power on and off faster than you can see. That flicking is called PWM.",
    careful: "The black metal fins get hot, so don't touch them after a long drive. Never join its 5V pin to the board's 5V pin. Always join its GND to the board's GND.",
    protip: "If you ever run short of space, the TB6612FNG does the same job, smaller and cooler."
  },
  hc05: {
    name: "HC-05 Bluetooth module", nick: "The radio",
    what: "A wireless link between an Android phone and the board.",
    why: "So you can drive the rover from your phone, with no cable trailing behind.",
    how: "Think of it as an invisible wire. A letter goes in at the phone and pops out at the board. The app sends F for forward, B for back, and so on.",
    careful: "Three things to remember. Its RXD pin is delicate and needs the resistor trick. iPhones can't talk to it at all. And you must unplug the wire on D0 while uploading code.",
    protip: "The R4 board has its own built-in Bluetooth, a newer kind that iPhones do understand. Getting that going is a great advanced challenge."
  },
  tcrt: {
    name: "IR line sensor TCRT5000", nick: "The floor eyes",
    what: "A little eye that looks down and tells black from white.",
    why: "With two of them, the rover can follow a black tape line all by itself.",
    how: "It shines an invisible infrared light at the floor. A white floor bounces the light straight back. Black tape swallows it. Light came back? White. Nothing came back? Black. Simple as that.",
    careful: "Bright sunshine is full of infrared and dazzles it. Keep it about 1 cm above the floor, and use the little blue knob to tune it.",
    protip: "With three or five of them in a row, the rover follows more smoothly and can even spot a crossroads."
  },
  esp32cam: {
    name: "ESP32-CAM + programmer", nick: "The eye",
    what: "A tiny computer with a camera on it, which sends live video over WiFi.",
    why: "You can drive the rover into another room and still see where it's going. Just like a real rescue robot.",
    how: "Surprise: it has its own brain, separate from the UNO, and runs its own program. The small board clipped underneath is only for loading that program. After that it comes off.",
    careful: "It gets warm, and it's hungry. Without a good steady 5 volts it restarts over and over.",
    protip: "This little thing can recognise faces and read QR codes. Imagine a rover that follows QR-code road signs!"
  },
  battery: {
    name: "2 × 18650 cells + holder", nick: "The fuel tank",
    what: "Two rechargeable cells in a holder. Together they give 7.4 volts.",
    why: "Once the USB cable comes off, something has to power the brain, the sensors and the camera. This is it.",
    how: "Each cell gives 3.7 volts. Line them up nose to tail and the voltages add: 3.7 + 3.7 = 7.4. The board then turns that into the steady 5 volts it likes.",
    careful: "Three rules, always. Switch the holder OFF when you finish. Check + matches + when you put cells in. And never let anything metal touch both ends of a cell.",
    protip: "A holder with a round plug fits straight into the board's power socket. No loose wires to come out mid-mission."
  },
  charger: {
    name: "2-slot 18650 charger", nick: "The fuel pump",
    what: "It fills the cells back up, and stops by itself when they're full.",
    why: "After a few hours of driving, the cells run out. Every explorer needs a fuel stop.",
    how: "Red light means still filling. Green light means full. A full cell measures 4.2 volts.",
    careful: "Charge on a hard surface like a table or a tiled floor. Never on a bed or sofa, and never overnight while everyone sleeps.",
    protip: "With a multimeter you can check a cell yourself: 4.2 volts is full, 3.0 is empty."
  },
  tape: {
    name: "Black electrical tape", nick: "The race track",
    what: "Ordinary black tape. You'll use it to draw the road for the line follower.",
    why: "The floor eyes need a clear, dark line on a light floor to follow.",
    how: "Black swallows infrared light and a pale floor bounces it back. That difference is all the sensors need.",
    careful: "Start with wide, gentle bends. Sharp corners are for experts!",
    protip: "Build a crossroads into your track, then teach the rover to turn left at it."
  }
};

// ---------------------------------------------------------------------
// GLOSSARY - words a first-timer might not know.
// ---------------------------------------------------------------------
const WORDS = {
  "Sketch": "What Arduino people call a program. Every project here is one sketch.",
  "Baud": "How fast the board and the laptop talk to each other. 115200 is simply the speed our sketches use. Both sides must pick the same number, or the messages come out as rubbish.",
  "Sketchbook": "The folder where the Arduino IDE keeps your sketches. Ours is the robo-rover folder.",
  "Port": "The name your laptop gives to the USB socket the board is plugged into.",
  "Jumper cap": "A tiny plastic clip that joins two pins. It pulls straight off with your fingers.",
  "Upload": "Sending your sketch from the laptop into the board. Like posting a letter.",
  "Library": "Code someone else already wrote and shared, so you don't have to start from zero.",
  "setup()": "The part of a sketch that runs once, when the board switches on.",
  "loop()": "The part of a sketch that runs round and round, forever.",
  "Pin": "One of the board's metal connection points. A pin can switch things on and off, or listen to a sensor.",
  "5V / GND": "5V is \"plus\" and GND (ground) is \"minus\". Electricity flows out of one and back into the other, so every part needs both.",
  "I2C": "A way for parts to chat using just two wires: SDA carries the message, SCL keeps the beat.",
  "Address": "The \"house number\" of an I2C part, like 0x3C. It's how the board knows who it's talking to.",
  "Serial Monitor": "A window in the Arduino IDE where the board can send you messages. It's the board's way of talking.",
  "HEX": "A way of writing numbers using 0–9 and A–F. 0x3C in HEX is 60 in everyday numbers.",
  "SPI": "Another way for parts to chat. Faster than I2C, but it needs 4 wires.",
  "UID": "The one-of-a-kind ID number inside an RFID card.",
  "if / else": "How a program chooses. IF this is true, do one thing. ELSE, do the other.",
  "Servo angle": "The direction a servo's arm points, from 0° to 180°.",
  "HIGH / LOW": "ON (5 volts) or OFF (0 volts). The two states of a pin.",
  "H-bridge": "Four switches that let a motor run both ways.",
  "PWM": "Flicking power on and off very fast to control speed. More \"on\" time means faster.",
  "Common ground": "Joining every GND together, so all the parts agree on what zero volts is.",
  "Pulse": "Running a motor for a short, exact time, like a quarter of a second.",
  "Voltage divider": "Two resistors in a row that turn a bigger voltage into a smaller one.",
  "Access point": "A WiFi network that a gadget creates all by itself.",
  "IP address": "A gadget's address on a network, like 192.168.4.1. It's how other gadgets find it.",
  "Calibrate": "Tuning a sensor so it reads properly in your room, with your light and your floor.",
  "Autonomous": "Doing a job all by itself, with nobody steering."
};

// ---------------------------------------------------------------------
// PROJECTS - in the order you should do them.
//   folder : where the sketch lives (the build copies the code in)
//   wiring : groups of connections, shown as tick-off rows
//            conns = [ part pin, goes to, wire colour ]
//            colours: red black yellow green blue orange purple white brown
//   steps  : (optional) custom steps instead of the usual five
// ---------------------------------------------------------------------
const LEVELS = [
  { id: "start", name: "Before you start", blurb: "Get the laptop ready and learn the safety rules. Half an hour, and you only do it once." },
  { id: "desk", name: "Level 1 · Desk", blurb: "Meet the parts one at a time, on your desk. No rover yet!" },
  { id: "rover", name: "Level 2 · Rover", blurb: "Now the fun part: turn the excavator into a robot that drives, grabs and sees." },
  { id: "you", name: "Level 3 · Your ideas", blurb: "Invent your own projects. This is where engineers are made." }
];

const PROJECTS = [
  // ------------------------------------------------------------- START
  {
    id: "setup", level: "start", num: "A", title: "Set up your laptop", time: "20 min", diff: 1,
    goal: "Get the Arduino app onto your laptop, so you have somewhere to write code.",
    bigIdea: "The Arduino IDE is your workshop. You write code in it, and it posts the code into the board.",
    words: ["Sketch", "Upload", "Library"],
    parts: ["unoR4", "usbc"],
    steps: [
      { title: "Install the Arduino IDE", html: `
        <p>First we need the workshop. Go to <strong>arduino.cc/en/software</strong>, download <strong>Arduino IDE 2</strong> and install it like any other app.</p>
        <p class="note">If the laptop asks for a password, that's a job for a grown-up.</p>` },
      { title: "Add the UNO R4 board", html: `
        <p>The IDE knows lots of boards, but not ours yet. Let's introduce them.</p>
        <ol><li>Open the Arduino IDE.</li>
        <li>On the left edge, click the second icon. That's the <strong>Boards Manager</strong>.</li>
        <li>Type <code>UNO R4</code> in the search box.</li>
        <li>Find <strong>Arduino UNO R4 Boards</strong> and click <strong>Install</strong>. Give it a minute.</li></ol>` },
      { title: "Point the IDE at the project folder", html: `
        <p>Now we tell the IDE where our projects live. Don't skip this one: the rover projects need it to find their helper code.</p>
        <ol><li>Open <strong>File → Preferences</strong>. (On a Mac it's <strong>Arduino IDE → Settings</strong>.)</li>
        <li>Find <strong>Sketchbook location</strong> and set it to the <code>robo-rover</code> folder.</li>
        <li>Click <strong>OK</strong>. Then close the IDE and open it again.</li></ol>
        <p>Look in <strong>File → Sketchbook</strong>. See all the projects? Perfect.</p>` },
      { title: "Install the libraries", html: `
        <p>A library is code that someone has already written and kindly shared. We'll borrow five. Click the third icon on the left (the <strong>Library Manager</strong>), search for each name and click <strong>Install</strong>. If it offers to install extras too, say <strong>Install all</strong>.</p>
        <ul><li><code>Adafruit SSD1306</code>, for the little screen</li>
        <li><code>MFRC522</code>, for the card reader</li>
        <li><code>Keypad</code> by Mark Stanley</li>
        <li><code>ArduinoGraphics</code>, for writing on the LED matrix</li>
        <li><code>Servo</code>, for the servo motor</li></ul>` },
      { title: "Check everything works", html: `
        <p>Moment of truth!</p>
        <ol><li>Plug the board into the laptop with the USB-C cable. A little light should come on.</li>
        <li>At the top of the IDE, open the board list and pick <strong>Arduino UNO R4 WiFi</strong>.</li></ol>
        <p>That's the workshop ready. Project 01 is your first real upload.</p>
        <p class="note">Board not in the list? Nine times out of ten it's the cable. Some cables only charge. Try another one.</p>` }
    ],
    doneWhen: "The top of the IDE says \"Arduino UNO R4 WiFi\" while the board is plugged in."
  },
  {
    id: "safety", level: "start", num: "B", title: "Safety rules", time: "10 min", diff: 1,
    goal: "Learn the handful of rules that keep you, the batteries and the boards in one piece.",
    bigIdea: "Electronics are safe when you respect three things: batteries, wiring and moving parts.",
    words: ["5V / GND"],
    parts: ["battery", "charger"],
    steps: [
      { title: "Batteries", html: `
        <p>These little cells hold a lot of energy. Treat them with respect and they're perfectly safe.</p>
        <ul><li>Charge them only in the <strong>charger</strong>, on a hard surface like a table or a tiled floor. Never on a bed or sofa, and never overnight.</li>
        <li>Match <strong>+</strong> to <strong>+</strong>. A cell put in backwards gets hot, fast.</li>
        <li><strong>Switch the holder OFF</strong> the moment you stop playing. Our cells can't protect themselves, and running them totally flat ruins them.</li>
        <li>Cell dented, swollen, torn or hot? Stop right there and fetch a grown-up.</li>
        <li>Never let metal touch both ends of a cell. No coins, no tools, no stray wires.</li></ul>` },
      { title: "Wiring", html: `
        <p>One golden rule here, and a few small ones.</p>
        <ul><li><strong>The golden rule: power off before you move any wire.</strong> USB out, battery switch off. Every time.</li>
        <li>Join all the GNDs together: board, motor drivers, both batteries. A missing GND is the number one reason robots go crazy.</li>
        <li>The card reader runs on <strong>3.3V</strong>, not 5V.</li>
        <li>Never connect 5V straight to GND.</li></ul>` },
      { title: "Moving robot", html: `
        <p>Motors don't care whether your finger is in the way.</p>
        <ul><li>First motor test? Put the rover <strong>on a box</strong>, tracks in the air. If the code is wrong, it goes nowhere.</li>
        <li>Fingers away from the tracks and the claw while they move.</li>
        <li>Drive on the floor. Tables have edges!</li></ul>` }
    ],
    doneWhen: "You can explain the three battery rules to someone else. Go on, find someone and try!"
  },

  // ------------------------------------------------------------- DESK
  {
    id: "01", level: "desk", num: "01", title: "Hello, LED matrix", time: "10 min", diff: 1,
    folder: "projects/level-1-desk/01-hello-matrix",
    goal: "Make your name slide across the board's own lights.",
    bigIdea: "Your code travels down the cable into the board. After that, the board runs it all by itself.",
    words: ["Sketch", "Upload", "setup()", "loop()"],
    parts: ["unoR4", "usbc"],
    wiring: [],
    noWiring: "No wires today! The LED matrix is already built into the board.",
    explain: [
      "The two #include lines borrow ready-made code for drawing letters.",
      "MESSAGE holds the words you want to show.",
      "setup() wakes up the LED matrix. It only needs doing once.",
      "loop() slides the message across. Then again. And again. Forever!"
    ],
    change: [["MESSAGE", "Put your own name between the quote marks."]],
    doneWhen: "Your name is sliding across the LED matrix. You just programmed a computer!",
    expect: "Board is alive! Look at the LED matrix.",
    tips: [
      ["Nothing happens when I press Upload", "Try another USB-C cable first. Then pick the port again under Tools → Port."],
      ["It says: ArduinoGraphics.h: No such file", "The ArduinoGraphics library isn't installed yet. Pop back to Setup, step 4."]
    ],
    challenge: ["Make the words race: change textScrollSpeed(60) to 30.", "Add your best friend's name to the message."]
  },
  {
    id: "02", level: "desk", num: "02", title: "OLED screen", time: "15 min", diff: 1,
    folder: "projects/level-1-desk/02-oled-hello",
    goal: "Write words on the tiny screen and make it count the seconds.",
    bigIdea: "Some parts chat with the board in a language called I2C. It needs only two wires!",
    words: ["I2C", "Address", "5V / GND"],
    parts: ["unoR4", "oled", "jumpers"],
    wiring: [{ label: "OLED screen", part: "oled", conns: [
      ["GND", "GND", "black"], ["VCC", "5V", "red"], ["SCL", "SCL", "yellow"], ["SDA", "SDA", "green"]] }],
    wireNote: "Can't find SCL and SDA? They're the two pins at the top-left corner of the board, right next to AREF.",
    explain: [
      "Adafruit_SSD1306 is a library that already knows how this screen works.",
      "display.begin(..., 0x3C) knocks on the screen's door. 0x3C is its address.",
      "Every lap of loop(), we wipe the sketch pad, write on it, then show it with display.display().",
      "millis() / 1000 turns the board's stopwatch into whole seconds."
    ],
    change: [["\"ROVER\"", "Swap it for your rover's name. Short names fit best."]],
    doneWhen: "The screen says ROVER and the seconds are ticking up.",
    expect: "(nothing, unless the screen can't be found)",
    tips: [
      ["The Serial Monitor says \"OLED not found\"", "The classic mistake: SDA and SCL the wrong way round. Swap those two wires."],
      ["Still a black screen", "A few screens live at address 0x3D. Change 0x3C to 0x3D in the code and upload again."]
    ],
    challenge: ["Draw a smiley face using display.drawCircle().", "Make it count down from 10 to 0, like a rocket launch."]
  },
  {
    id: "03", level: "desk", num: "03", title: "Distance meter", time: "20 min", diff: 2,
    folder: "projects/level-1-desk/03-distance-meter",
    goal: "Measure how far away things are, using sound. Then show it on the screen.",
    bigIdea: "A sensor turns something in the real world into a number. And numbers are something a program can work with.",
    words: ["Pin", "Serial Monitor"],
    parts: ["unoR4", "hcsr04", "oled", "breadboard", "jumpers"],
    wiring: [
      { label: "Ultrasonic sensor", part: "hcsr04", conns: [
        ["VCC", "5V", "red"], ["Trig", "D2", "yellow"], ["Echo", "D3", "green"], ["GND", "GND", "black"]] },
      { label: "OLED screen", part: "oled", conns: [
        ["GND", "GND", "black"], ["VCC", "5V", "red"], ["SCL", "SCL", "blue"], ["SDA", "SDA", "purple"]] }
    ],
    wireNote: "Two parts both want 5V and GND, but the board has only a few of those pins. Use the breadboard's long red (+) and blue (−) lines to share them.",
    explain: [
      "readCm() makes the sensor shout: Trig goes ON for a tiny moment.",
      "pulseIn() is the stopwatch. It times how long the echo takes to come back.",
      "Divide that time by 58 and, like magic, you have centimetres.",
      "The bar at the bottom of the screen grows as your hand gets closer."
    ],
    change: [],
    doneWhen: "It tells you the right distance to a wall. Don't trust it? Check with a ruler!",
    expect: "Distance: 42 cm\nDistance: 41 cm",
    tips: [
      ["It always shows ---", "Either Trig and Echo are swapped, or the sensor isn't getting its 5V."],
      ["The numbers jump all over the place", "Aim it at something flat and hard, like a book. Soft things swallow the sound."]
    ],
    challenge: ["Build a parking sensor. Buzzer + to D8, then beep faster as things get closer with tone(8, 1000, 50)."],
    protip: "Remember this one. The very same code becomes the rover's eyes in project 16."
  },
  {
    id: "04", level: "desk", num: "04", title: "RFID reader", time: "20 min", diff: 2,
    folder: "projects/level-1-desk/04-rfid-reader",
    goal: "Read the secret ID number hidden inside your card and key-tag.",
    bigIdea: "Every RFID card has its own ID. No two are the same, just like fingerprints.",
    words: ["SPI", "UID", "HEX"],
    parts: ["unoR4", "rc522", "jumpers"],
    wiring: [{ label: "RFID reader", part: "rc522", conns: [
      ["SDA", "D10", "yellow"], ["SCK", "D13", "green"], ["MOSI", "D11", "blue"], ["MISO", "D12", "purple"],
      ["RST", "D9", "white"], ["GND", "GND", "black"], ["3.3V", "3.3V", "orange"]] }],
    wireNote: "Watch out! This part wants 3.3V, NOT 5V. And leave its IRQ pin empty.",
    explain: [
      "SPI.begin() starts the 4-wire language the reader speaks.",
      "PICC_IsNewCardPresent() asks: is there a card nearby?",
      "The for-loop prints the card's ID one piece at a time, written in HEX.",
      "PICC_HaltA() tells the card: thanks, you can be quiet now."
    ],
    change: [],
    doneWhen: "You've written down the IDs of both your card and your key-tag. Keep them. You'll need them later!",
    expect: "Hold a card or key-tag near the reader...\nCard ID: 93 4F 2A 1C",
    tips: [
      ["Nothing happens", "Seven wires is a lot. Check each one. Then hold the card flat, about a finger's width from the reader."],
      ["I see strange symbols, not letters", "The Serial Monitor is on the wrong speed. Set it to 115200."]
    ],
    challenge: ["Make it say \"Welcome, <your name>!\" for YOUR card, and \"Access denied\" for any other."]
  },
  {
    id: "05", level: "desk", num: "05", title: "Keypad safe", time: "30 min", diff: 2,
    folder: "projects/level-1-desk/05-keypad-safe",
    goal: "Build a safe that opens only for your secret PIN. Wrong PIN? Angry beep!",
    bigIdea: "Programs make choices with if and else: IF the PIN is right, open. ELSE, beep.",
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
      "SECRET_PIN is the code that opens the safe. Shh!",
      "keypad.getKey() tells us which key you just pressed, if any.",
      "When you press #, the program compares what you typed with SECRET_PIN.",
      "Right? The servo swings to 90° and the safe opens. Wrong? One long, grumpy beep."
    ],
    change: [["SECRET_PIN", "Pick your own secret code. Digits only."]],
    doneWhen: "The right PIN opens the latch, and a wrong one gets the angry beep.",
    expect: "Safe is LOCKED. Type the PIN and press #\n****Correct! Opening...",
    tips: [
      ["I press 1 and it thinks I pressed something else", "The ribbon is in backwards. Turn the whole row of 8 wires around."],
      ["The board restarts when the servo moves", "The servo is grabbing too much power. Try a better USB cable, or feed the servo from the breadboard's 5V line."]
    ],
    challenge: ["Three wrong tries? Lock the keypad for 30 seconds.", "Build a cardboard box around it. Now it's a real safe!"]
  },
  {
    id: "06", level: "desk", num: "06", title: "Room intruder alarm", time: "20 min", diff: 1,
    folder: "projects/level-1-desk/06-pir-room-alarm",
    goal: "Catch anyone who sneaks into your room, with a flashing warning and an alarm.",
    bigIdea: "A sensor never gets bored. It can keep watch all day while you're away.",
    words: ["HIGH / LOW"],
    parts: ["unoR4", "pir", "buzzer", "jumpers"],
    wiring: [
      { label: "PIR sensor", part: "pir", conns: [["VCC", "5V", "red"], ["OUT", "D2", "yellow"], ["GND", "GND", "black"]] },
      { label: "Buzzer", part: "buzzer", conns: [["+", "D8", "green"], ["−", "GND", "black"]] }
    ],
    explain: [
      "alertFrame is a picture of a big \"!\" drawn with 1s (LED on) and 0s (LED off). Squint and you'll see it.",
      "setup() waits 30 seconds, because the sensor needs time to settle.",
      "When the sensor says HIGH, somebody moved! We flash the \"!\" and beep five times."
    ],
    change: [],
    doneWhen: "It catches someone walking into your room. (Ask them nicely to walk in.)",
    expect: "Warming up the PIR sensor (30 s)...\nAlarm ARMED.\nINTRUDER!",
    tips: [["It goes off all the time", "It's too jumpy. Turn the sensitivity knob down, and keep it away from heaters and sunny windows."]],
    challenge: ["Join it with project 04: the alarm stays quiet if YOUR card was scanned first."]
  },

  // ------------------------------------------------------------- ROVER
  {
    id: "10", level: "rover", num: "10", title: "Explore the excavator", time: "1–2 hours", diff: 1,
    goal: "Build the excavator, play with it, and then turn detective: which wire moves which motor?",
    bigIdea: "Swap a motor's two wires and it spins the other way. Everything the rover does is built on that.",
    words: ["5V / GND"],
    parts: ["excavator"],
    steps: [
      { title: "Build it and play", html: `
        <p>No code today. Build the excavator exactly as its own manual shows, then drive it with its remote.</p>
        <p>Play properly! How fast does it go? How far does the arm reach? What can the claw pick up? You're getting to know your robot's body.</p>
        <p class="note">Time spent playing now makes every later project easier. That's official.</p>` },
      { title: "Photograph and label", html: `
        <p>Soon we'll unplug the excavator's control box and put our own brain in. Let's make sure we can always find our way back.</p>
        <ol><li>Take a clear photo of all the wires plugged into the control box. <strong>Keep the box safe.</strong></li>
        <li>Wrap a piece of tape round each motor's pair of wires and write its job: <code>LEFT TRACK</code>, <code>RIGHT TRACK</code>, <code>BASE</code>, <code>BOOM</code>, <code>CLAW</code>.</li>
        <li>Found one more motor? Label it <code>STICK</code>.</li></ol>` },
      { title: "The battery test (with a grown-up)", html: `
        <p>Time for a real experiment.</p>
        <ol><li>Unplug one motor from the control box.</li>
        <li>Touch its two wires to the + and − of the excavator's battery, just for <strong>one second</strong>. Which way did it move?</li>
        <li>Now swap the two wires and touch again. What happened?</li></ol>
        <p>It went the other way! That swap is exactly what the motor driver will do for us in the next project, so the Arduino can choose the direction.</p>
        <p class="note">Did you find a fourth arm motor? Leave it unplugged for now. The board has no pins left for it yet.</p>` }
    ],
    doneWhen: "Every motor wire has a label, and you know which way each motor turns."
  },
  {
    id: "11", level: "rover", num: "11", title: "Track test", time: "45 min", diff: 2,
    folder: "projects/level-2-rover/11-track-test",
    goal: "Connect the tracks to the brain and make sure forward really means forward.",
    bigIdea: "A motor driver is a switch for big currents that the brain can flip from a safe distance.",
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
    wireNote: "Before you start: pull the two little jumper caps off ENA and ENB. Leave the 5V jumper cap ON.",
    explain: [
      "#include <RoverKit.h> loads our rover helper. It remembers every pin so you don't have to.",
      "rover.tracks.forward(180) drives both tracks forward at speed 180. Top speed is 255.",
      "spinLeft() runs the left track backwards and the right one forwards. The rover turns on the spot, like a tank.",
      "step() says what should be happening, waits a second and a half, then stops."
    ],
    change: [["setReversed", "A track going the wrong way? Delete the // in front of its setReversed(true) line."]],
    doneWhen: "With the rover up on a box: forward is forward, and spin-left turns left.",
    expect: "FORWARD (both tracks push the rover ahead)\nBACKWARD\nSPIN LEFT (left back, right forward)",
    tips: [
      ["The motors hum but don't turn", "They're hungry. Charge the excavator's battery, or raise the speed to 220."],
      ["The board restarts when the motors start", "A GND wire is missing somewhere. Every GND must be joined to every other GND."],
      ["It says: RoverKit.h: No such file", "The IDE doesn't know where our folder is. Go back to Setup, step 3."]
    ],
    challenge: ["Drive in a square: forward, turn, forward, turn...", "Find the magic number: how long must it spin to turn exactly 90°?"],
    protip: "If you needed setReversed here, you'll need the same line in every rover sketch that follows."
  },
  {
    id: "12", level: "rover", num: "12", title: "Arm test", time: "45 min", diff: 2,
    folder: "projects/level-2-rover/12-arm-test",
    goal: "Move the arm and the claw by typing letters on your keyboard.",
    bigIdea: "The arm has no sensor to say where it is. So we move it in tiny steps of time, a nudge at a time.",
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
    wireNote: "This time, leave the ENA and ENB jumper caps ON for drivers #2 and #3. The arm always runs at full power.",
    explain: [
      "Serial.read() picks up one letter that you typed in the Serial Monitor.",
      "switch (c) is like a row of labelled doors: one for each letter.",
      "pulse(+1, 250) gives a motor a nudge: run for a quarter of a second, then stop."
    ],
    change: [["PULSE_MS", "A bigger number means a bigger nudge per key press."]],
    doneWhen: "You can pick up a matchbox using nothing but the keyboard.",
    expect: "Arm test ready: q/a base, w/s boom, e/d claw, x stop\nboom up\nclaw close",
    tips: [["A motor goes the opposite way to its label", "Easy fix: delete the // in front of its setReversed(true) line."]],
    challenge: ["How many nudges lift the boom from the bottom to the top? Count them and write it down!", "Make the \"r\" key do a whole pick-up move on its own."]
  },
  {
    id: "13", level: "rover", num: "13", title: "Bluetooth drive", time: "30 min", diff: 3,
    folder: "projects/level-2-rover/13-bluetooth-drive",
    goal: "Drive the rover from an Android phone.",
    bigIdea: "A wireless message is just letters flying through the air.",
    words: ["Voltage divider"],
    parts: ["hc05", "resistor", "jumpers"],
    wiring: [{ label: "HC-05 Bluetooth", part: "hc05", conns: [
      ["VCC", "5V", "red"], ["GND", "GND", "black"], ["TXD", "D0 (RX)", "green"], ["RXD", "D1 via divider", "yellow"]] }],
    wireNote: "The yellow wire needs a little helper, the voltage divider. From D1, go through one 1 kΩ resistor to an empty breadboard row. From that row, one wire goes to the HC-05's RXD. From the same row, two 1 kΩ resistors in a line go to GND. That turns 5 volts into a gentle 3.3.",
    explain: [
      "Serial1 is the board's second chat line, on pins D0 and D1.",
      "Each letter from the app is one order: F means forward, S means stop, and so on.",
      "The digits 0 to 9 set the speed."
    ],
    change: [["FAILSAFE_MS", "Set it to 1000 if your app keeps sending while you hold a button. Then the rover stops by itself if the phone wanders out of range."]],
    doneWhen: "You can drive around a chair and back again.",
    expect: "Waiting for Bluetooth commands...\nFFFFSLLLS",
    tips: [
      ["The upload fails", "The Bluetooth module is hogging the line. Unplug the wire on D0, upload, then plug it back."],
      ["The app can't connect", "Pair with HC-05 in Android's Bluetooth settings first. The PIN is 1234."],
      ["I have an iPhone", "Sorry, iPhones can't talk to this module. Skip ahead to project 14, which works on any phone."]
    ],
    challenge: ["The app has spare buttons. Make two of them swing the arm's base left and right."]
  },
  {
    id: "14", level: "rover", num: "14", title: "WiFi drive", time: "30 min", diff: 3,
    folder: "projects/level-2-rover/14-wifi-drive",
    goal: "Drive the rover and work the arm from ANY phone, using just its web browser.",
    bigIdea: "The rover can create its own WiFi network and hand out its own web page. No internet needed!",
    words: ["Access point", "IP address"],
    parts: ["unoR4"],
    wiring: [],
    noWiring: "No new wires! This uses the tracks and arm you already wired in projects 11 and 12.",
    explain: [
      "WiFi.beginAP() makes the rover create a WiFi network called RoboRover.",
      "PAGE is the web page your phone will show, written in HTML, the language of web pages.",
      "While you hold a button, your phone sends its letter five times a second.",
      "If the letters stop arriving for 0.6 seconds, the rover stops by itself. That safety net is called a failsafe."
    ],
    change: [["AP_PASS", "Choose your own WiFi password. It needs 8 characters or more."]],
    doneWhen: "You're driving, lifting and grabbing with nothing but your phone.",
    expect: "Join WiFi 'RoboRover' and open http://192.168.4.1",
    tips: [
      ["The page won't open", "Type http://192.168.4.1 exactly as written. If it still won't, switch off mobile data for a moment."],
      ["I can't see the RoboRover WiFi", "Give it ten seconds after switching on, then look again."]
    ],
    challenge: ["Change the button colours inside PAGE.", "Add a \"Dance\" button that makes the rover do a little routine."]
  },
  {
    id: "15", level: "rover", num: "15", title: "Line follower", time: "45 min", diff: 3,
    folder: "projects/level-2-rover/15-line-follower",
    goal: "Lay down a track of black tape and watch the rover follow it, all by itself.",
    bigIdea: "A robot can look clever by obeying a few simple rules, very fast.",
    words: ["Calibrate", "Autonomous"],
    parts: ["tcrt", "tape", "jumpers"],
    wiring: [
      { label: "Left IR sensor", part: "tcrt", conns: [["VCC", "5V", "red"], ["GND", "GND", "black"], ["D0", "A2", "yellow"]] },
      { label: "Right IR sensor", part: "tcrt", conns: [["VCC", "5V", "red"], ["GND", "GND", "black"], ["D0", "A3", "green"]] }
    ],
    wireNote: "Fix both sensors at the front, looking down, about 1 cm above the floor and 3 cm apart. The tape should run between them, like a road between two kerbs.",
    explain: [
      "Neither sensor sees black? The line is safely between them. Drive straight.",
      "Left sensor sees black? The line has drifted left. Turn left to chase it.",
      "Right sensor sees black? Turn right.",
      "Both see black? That's the finish line. Stop!"
    ],
    change: [["TEST_SENSORS", "Leave it true while you tune the sensors. Change it to false when you're ready to drive."], ["SPEED", "Start slow at 150. Speed up once it works."]],
    doneWhen: "It finishes a whole lap without any help from you.",
    expect: "Sensor test mode\nleft: floor   right: floor\nleft: LINE    right: floor",
    tips: [
      ["It says LINE when it's over the white floor", "Turn the little blue knob. Still wrong? Change IR_ON_LINE to LOW in RoverKit.h."],
      ["It spins in circles", "Left and right are mixed up. Swap the wires on A2 and A3."]
    ],
    challenge: ["Make it stop when something blocks the line. (You'll need the ultrasonic sensor!)"]
  },
  {
    id: "16", level: "rover", num: "16", title: "Obstacle avoider", time: "30 min", diff: 2,
    folder: "projects/level-2-rover/16-obstacle-avoider",
    goal: "Let the rover explore the room on its own, without ever crashing.",
    bigIdea: "Sense, think, act. Then again, and again. That little loop is how every robot works.",
    words: ["Autonomous"],
    parts: ["hcsr04", "jumpers"],
    wiring: [{ label: "Ultrasonic sensor (front of rover)", part: "hcsr04", conns: [
      ["VCC", "5V", "red"], ["Trig", "D2", "yellow"], ["Echo", "D3", "green"], ["GND", "GND", "black"]] }],
    explain: [
      "rover.distanceCm() asks: how far is the nearest thing ahead?",
      "Further than SAFE_CM? All clear, drive on.",
      "Closer than that? Stop, back up a bit, spin a random way and try again."
    ],
    change: [["SAFE_CM", "How close is too close? Try numbers between 20 and 40."]],
    doneWhen: "It roams the room for two whole minutes without bumping into anything.",
    expect: "Exploring in 3 seconds...\n87 cm\n24 cm",
    tips: [["It keeps hitting chair legs", "Thin things are hard for bat ears to hear. Raise SAFE_CM, or slow the rover down."]],
    challenge: ["Teach it to look both ways before turning, and pick the clearer side."]
  },
  {
    id: "17", level: "rover", num: "17", title: "Camera eye", time: "1 hour", diff: 3,
    goal: "See what the rover sees: live video on your phone.",
    bigIdea: "A robot can have more than one brain, each doing its own job.",
    words: ["IP address"],
    parts: ["esp32cam"],
    steps: [
      { title: "Teach the IDE about the ESP32", html: `
        <p>The camera board is a different kind of computer from the UNO, so the IDE needs to learn about it first.</p>
        <ol><li>Open <strong>Settings</strong> and paste this into <strong>Additional boards manager URLs</strong>:<br><code>https://espressif.github.io/arduino-esp32/package_esp32_index.json</code></li>
        <li>Open the <strong>Boards Manager</strong>, search <code>esp32</code> and install <strong>esp32 by Espressif Systems</strong>. This one takes a few minutes.</li>
        <li>Push the camera board onto the programmer board and plug it in with a micro-USB cable.</li>
        <li>Pick the board <strong>AI Thinker ESP32-CAM</strong>.</li></ol>` },
      { title: "Upload the camera code", html: `
        <p>Good news: someone has already written the camera program. We just need to tell it about your WiFi.</p>
        <ol><li>Open <strong>File → Examples → ESP32 → Camera → CameraWebServer</strong>.</li>
        <li>Find the lines that start <code>#define CAMERA_MODEL</code>. Only <code>CAMERA_MODEL_AI_THINKER</code> should be switched on. Put <code>//</code> in front of all the others.</li>
        <li>Type your home WiFi name and password into <code>ssid</code> and <code>password</code>.</li>
        <li>Upload. Then open the Serial Monitor at 115200 and press the board's <strong>RST</strong> button.</li>
        <li>It prints an address like <code>http://192.168.1.23</code>. Open that on your phone (on the same home WiFi) and press <strong>Start Stream</strong>.</li></ol>
        <p class="note">Upload failing? Hold the IO0 button, tap RST, let go of IO0, then upload again.</p>` },
      { title: "Put it on the rover", html: `
        <ol><li>Unclip the camera from its programmer board.</li>
        <li>Two wires: camera <strong>5V</strong> to the board's <strong>5V</strong>, and <strong>GND</strong> to <strong>GND</strong>.</li>
        <li>Stick it on the front, looking forward. Double-sided tape does the job.</li></ol>
        <p class="note">A puzzle for later: the camera joins your home WiFi, but project 14 makes its own RoboRover WiFi. Can you get both onto the same network? Hint: WiFi.begin(ssid, pass). (Project 20 solves it, too.)</p>` }
    ],
    doneWhen: "You can drive the rover while looking only at the video on your phone.",
    challenge: ["Sit the camera on the SG90 servo, so it can look around."]
  },

  // ------------------------------------------------------------- YOU
  {
    id: "make", level: "you", num: "30+", title: "Make your own project", time: "your call", diff: 2,
    goal: "Take an idea of your own, build it, and add it to this tutorial for the next person.",
    bigIdea: "Engineers don't only follow instructions. They write new ones.",
    words: ["Sketch", "Library"],
    parts: [],
    steps: [
      { title: "Pick an idea", html: `
        <p>The best first idea is a small one. Here are some to steal, easiest first:</p>
        <ul><li>A parking sensor that beeps faster as the wall gets closer</li>
        <li>An RFID ignition key: the rover only drives after it sees your card</li>
        <li>An OLED dashboard showing distance and speed</li>
        <li>A "look both ways" obstacle avoider, using the servo</li>
        <li>Record the arm's moves, then play them back</li>
        <li>Night patrol: the PIR spots movement and the rover drives over to look</li>
        <li>Tilt-to-drive, using the GY-6500 motion sensor</li></ul>
        <p>Or better still, your own idea. What do <em>you</em> wish the rover could do?</p>` },
      { title: "Create the sketch", html: `
        <ol><li>Copy the folder <code>projects/template</code>.</li>
        <li>Paste it into a level folder. Rename the folder <em>and</em> the <code>.ino</code> file inside it to the same name, like <code>projects/level-3-ideas/30-parking-sensor/30-parking-sensor.ino</code>. (The IDE is fussy: the two names must match.)</li>
        <li>Fill in the comment box at the top: the goal, the parts, the wiring. Your future self will thank you.</li>
        <li>For a rover project, start with <code>#include &lt;RoverKit.h&gt;</code> and never type motor pin numbers yourself.</li></ol>` },
      { title: "Add it to this tutorial", html: `
        <p>Now make it official.</p>
        <ol><li>Open <code>tutorial/src/data.js</code>.</li>
        <li>Copy one whole project entry, from its <code>{</code> to its <code>},</code>. Paste it near the end and change the words to describe your project.</li>
        <li>In the robo-rover folder, run <code>python3 tutorial/build.py</code>.</li>
        <li>Refresh this page. There's your project, on the map!</li></ol>` }
    ],
    doneWhen: "Your very own project appears on the project map."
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
