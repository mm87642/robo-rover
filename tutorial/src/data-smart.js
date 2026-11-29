// =====================================================================
//  Robo Rover tutorial - CONTENT, part 2: the smart rover tiers.
//  Level 3 (free), Enhanced (laser radar) and Pro (360° lidar).
//  Each Enhanced / Pro project carries its own shopping list ("shop").
//
//  Steps can be written out ({title, html}) or borrowed from the usual
//  five with {std: "parts" | "wire" | "code" | "test" | "levelup"}.
// =====================================================================
Object.assign(WORDS, {
  "Module": "One file with one job. Small modules are easier to understand, test and fix than one giant file.",
  "Interface": "The few commands a module lets other modules use. Everything else inside it stays private.",
  "RAM": "The board's working memory. It is wiped when the power goes off. The UNO R4 has 32,768 bytes of it.",
  "localStorage": "A small notebook inside the browser, where a web page can save short pieces of text.",
  "API key": "A long secret password that lets an app use a service. Never share it or put it in project files.",
  "Server": "A program that waits for requests and answers them. Our rover is a tiny server.",
  "localhost": "A special address that means 'this same computer'.",
  "Lidar": "A sensor that measures distance with laser light. A 360° lidar spins to measure all around.",
  "Odometry": "Working out how far the robot has moved, usually by counting wheel turns."
});

Object.assign(PARTS, {
  laptop: {
    name: "Laptop with Chrome", nick: "Mission Control",
    what: "Runs the Mission Control app: the screen, the microphone, the speaker and the link to the AI.",
    why: "The Arduino is far too small to understand speech or talk to an AI. The laptop does the heavy thinking and sends the rover simple one-letter commands.",
    how: "The app is a web page made of small files. A tiny program on the laptop hands those files to Chrome at the address http://localhost:8000.",
    careful: "The laptop and the rover must be on the same home WiFi.",
    protip: "A Raspberry Pi riding on the rover can do the laptop's job, so the rover carries its own Mission Control."
  },
  vl53: {
    name: "VL53L0X laser distance sensor", nick: "The laser eye",
    what: "Measures distance with an invisible laser, up to about 1.2 to 2 metres.",
    why: "Its beam is much narrower than the ultrasonic sensor's, so the radar picture is sharper. It is also faster.",
    how: "It sends out a tiny pulse of laser light and times how long the light takes to bounce back. That is called time of flight. Light is so fast that the chip measures billionths of a second.",
    careful: "It has a shorter range than the ultrasonic sensor, and bright sunlight or black surfaces shorten it more. The laser is eye-safe, but don't press it against your eye.",
    protip: "The VL53L1X is its big brother and reaches about 4 metres."
  },
  lidar: {
    name: "360° lidar (RPLidar C1 or A1)", nick: "The spinning eye",
    what: "A laser distance sensor that spins and measures thousands of points a second, all the way round.",
    why: "It sees the whole room at once, which is what real room mapping needs. Robot vacuum cleaners use one.",
    how: "A small motor spins the laser. For every tiny turn it reports an angle and a distance. One full turn gives a complete outline of the room.",
    careful: "It sends far more data than an Arduino can handle, so it needs a Raspberry Pi or a laptop. Keep fingers and wires away from the spinning top.",
    protip: "With a lidar and a Raspberry Pi the rover can run ROS 2, the software real robots use."
  },
  pi: {
    name: "Raspberry Pi (4 or 5, 4 GB)", nick: "The big brain",
    what: "A full computer the size of a playing card. It runs Linux, like a small laptop without a screen.",
    why: "It has about 100,000 times more memory than the Arduino. That is enough to read the lidar and build a map.",
    how: "The Pi does the thinking and tells the Arduino what to do through a USB cable. The Arduino stays in charge of the motors.",
    careful: "It needs a steady 5 V supply of 3 amps or more, and it must be shut down properly before the power is cut.",
    protip: "The Pi can also do the camera, voice and Mission Control jobs, all on board."
  }
});

LEVELS.splice(LEVELS.findIndex(l => l.id === "you"), 1,   // (replaces the plain "Your ideas" level from data.js)
  { id: "smart", name: "Level 3 · Smart rover", blurb: "A control app, voice commands, an AI brain and a radar. Free, with the parts you already have." },
  { id: "enhanced", name: "Enhanced · Laser eyes", blurb: "One small extra part makes the radar sharper and faster. It has its own short shopping list." },
  { id: "pro", name: "Pro · 360° lidar", blurb: "A spinning laser and a second computer, for real room maps. A big step up in cost and difficulty." },
  { id: "you", name: "Your ideas", blurb: "Invent your own projects. This is where engineers are made." });

PROJECTS.splice(PROJECTS.findIndex(p => p.id === "make"), 0,
  // ------------------------------------------------------------- LESSON
  {
    id: "19", level: "smart", num: "19", title: "How apps are built", time: "30 min", diff: 2,
    goal: "Learn the five habits good app builders use, by looking inside Mission Control.",
    bigIdea: "A good app is a team of small helpers. Each helper has one job, and they pass each other notes.",
    words: ["Module", "Interface", "RAM", "localStorage"],
    parts: [],
    steps: [
      { title: "One job each", html: `
        <p>Think of a restaurant kitchen. One person takes orders, one cooks, one washes up. If the cook also had to take orders and wash up, everything would go wrong at once.</p>
        <p>Apps work the same way. Mission Control is split into small files called <strong>modules</strong>. Each one has a single job, written at the top of the file:</p>
        <div class="tbl"><table><thead><tr><th>File</th><th>Its one job</th><th>Like…</th></tr></thead><tbody>
        <tr><td><code>config.js</code></td><td>Your choices: name, command words, personality</td><td>The menu</td></tr>
        <tr><td><code>rover.js</code></td><td>Carries messages to the rover</td><td>The delivery rider</td></tr>
        <tr><td><code>drive.js</code></td><td>Buttons, keys and timed moves</td><td>The driver</td></tr>
        <tr><td><code>radar.js</code></td><td>Scans and draws the picture</td><td>The map maker</td></tr>
        <tr><td><code>talk.js</code></td><td>Listens, understands, answers</td><td>The waiter</td></tr>
        <tr><td><code>brain.js</code></td><td>Asks the AI</td><td>The expert on the phone</td></tr>
        <tr><td><code>storage.js</code></td><td>Remembers the settings</td><td>The notebook</td></tr>
        <tr><td><code>events.js</code></td><td>Passes news between modules</td><td>The notice board</td></tr>
        <tr><td><code>main.js</code></td><td>Starts everyone and connects them</td><td>The team captain</td></tr>
        </tbody></table></div>
        <p><strong>Why bother?</strong> When the radar looks wrong, you open <code>radar.js</code> and nothing else. A bug has only one place to hide.</p>
        <p><strong>When to split a file:</strong> when you can't say its job in one short sentence without using the word "and".</p>` },
      { title: "Doors, not walls", html: `
        <p>Modules need to work together, but they shouldn't poke around inside each other. So each module has a few <strong>doors</strong>: commands it offers to the others. In the code, a door starts with the word <code>export</code>.</p>
        <p>For example, <code>rover.js</code> offers just four doors: <code>send()</code>, <code>ping()</code>, <code>scanRoom()</code> and <code>getDistance()</code>. Nobody else knows <em>how</em> it reaches the rover.</p>
        <p><strong>Why that matters:</strong> one day you might switch from WiFi to Bluetooth. Only <code>rover.js</code> would change. The driver, the radar and the AI would never notice.</p>
        <p>Sometimes a module just has news to share, like "the rover went offline". It pins a note on the <strong>notice board</strong> (<code>events.js</code>) with <code>emit()</code>, and any module that cares reads it with <code>on()</code>. The sender doesn't need to know who is listening.</p>
        <p class="callout tip"><span><strong>Try it:</strong> open <code>app/js/rover.js</code> and count the lines that start with <code>export</code>. Those are its doors.</span></p>` },
      { title: "Pack a small backpack", html: `
        <p>The Arduino's working memory (its <strong>RAM</strong>) is 32,768 bytes. One photo from a phone is about 3,000,000 bytes. So the whole board has room for about one hundredth of a photo!</p>
        <p>A program that fills the memory crashes or behaves strangely. Good builders pack like hikers. Three rules:</p>
        <ol>
        <li><strong>Carry only what you need.</strong> The app keeps the newest radar scan, the last 12 chat messages and the last 50 lines on screen. Older ones are dropped.</li>
        <li><strong>Send things in small pieces.</strong> When the rover scans, it sends each measurement the moment it is taken. It never builds the whole answer in memory first. Look for <code>sendScan</code> in the project 20 sketch.</li>
        <li><strong>Use short codes.</strong> The app sends the single letter <code>F</code>, not the word "forward". One byte instead of seven, sent five times a second.</li>
        </ol>
        <p><strong>When to care:</strong> always on the Arduino. On a laptop, care when something grows forever, like a chat that is never trimmed.</p>
        <p class="callout tip"><span><strong>Try it:</strong> after uploading a sketch, the Arduino IDE prints "Global variables use … bytes". That is how full the backpack is before the program even starts. Ours uses about a quarter.</span></p>` },
      { title: "The notebook", html: `
        <p>When you close a web page, it forgets everything. To remember things, a page can write short notes in the browser's notebook, called <strong>localStorage</strong>. Mission Control uses it for your settings.</p>
        <div class="tbl"><table><thead><tr><th>Question</th><th>Our answer</th><th>Why</th></tr></thead><tbody>
        <tr><td>What do we save?</td><td>Four short texts: rover address, camera address, AI key, AI model</td><td>They are small, and typing them again every time would be annoying</td></tr>
        <tr><td>What do we not save?</td><td>The chat, radar scans, video</td><td>They are big, go out of date quickly and are easy to make again</td></tr>
        <tr><td>When do we save?</td><td>Only when you press Save</td><td>Saving on every key press would store half-typed mistakes</td></tr>
        <tr><td>What if the notebook is empty?</td><td>Every setting has a default</td><td>Notebooks get wiped: private windows, a new browser, cleared data</td></tr>
        </tbody></table></div>
        <p>Two more things worth knowing:</p>
        <ul>
        <li>The notebook belongs to <strong>one browser on one computer</strong>. Your phone can't see what your laptop saved.</li>
        <li>It is <strong>not a safe</strong>. Anyone who uses this browser can read it. That is why the AI key belongs to a grown-up, and why you should not save it on a shared computer.</li>
        </ul>
        <p>Notice that only <code>storage.js</code> touches the notebook. If we ever change how settings are saved, one file changes.</p>
        <p class="note">The Arduino has a notebook too, called EEPROM. The first sketches don't use it, but it is how a rover could remember its settings with the power off.</p>` },
      { title: "Plan for trouble", html: `
        <p>Beginners write code for when everything works. Engineers also write code for when it doesn't. WiFi drops, batteries fade and people type odd things. Mission Control has four safety nets:</p>
        <ol>
        <li><strong>A failsafe.</strong> The app repeats each drive command five times a second. If the rover hears nothing for 0.6 seconds, it stops by itself. A lost connection can't cause a runaway.</li>
        <li><strong>Never wait forever.</strong> Every message to the rover has a time limit. If no answer comes, the app gives up and shows "Not connected".</li>
        <li><strong>Check what comes from outside.</strong> The AI's answer comes from the internet, so <code>brain.js</code> checks it like a stranger's parcel: only command letters it knows, at most 8 moves, at most 3 seconds each.</li>
        <li><strong>Helpful error messages.</strong> A good message says what went wrong and what to do next, such as "The rover did not answer. Check it is switched on and that the address in Settings is right."</li>
        </ol>
        <h3>Check yourself</h3>
        <p>Which file would you open to…</p>
        <details class="wtable"><summary>…teach the rover a new voice command?</summary><p><code>config.js</code>, in the phrases list.</p></details>
        <details class="wtable"><summary>…change the radar's colours?</summary><p><code>style.css</code> (the tokens <code>--blip</code> and <code>--screen</code>). <code>radar.js</code> only reads them.</p></details>
        <details class="wtable"><summary>…make the AI remember more of the chat?</summary><p><code>brain.js</code>, the number called <code>KEEP</code>. A bigger number means more memory used and a slower answer.</p></details>
        <details class="wtable"><summary>…switch the rover from WiFi to Bluetooth?</summary><p>Only <code>rover.js</code>. That is the whole point of doors!</p></details>` }
    ],
    doneWhen: "You can explain to someone why Mission Control is nine small files and not one big one."
  },

  // ------------------------------------------------------------- 20
  {
    id: "20", level: "smart", num: "20", title: "Mission Control app", time: "1 hour", diff: 3,
    folder: "projects/level-3-smart/20-mission-control",
    goal: "Put the rover on your home WiFi and drive it from an app you can change yourself.",
    bigIdea: "The rover is a tiny server: the app asks, the rover answers. The laptop thinks, the rover moves.",
    words: ["Server", "localhost", "IP address"],
    parts: ["unoR4", "laptop"],
    noWiring: "No new wires. This uses the tracks and arm from projects 11 and 12.",
    explain: [
      "WiFi.begin() joins your home WiFi, using the name and password in the wifi_secrets.h tab.",
      "The rover answers three requests: /c (do a command), /ping (are you there?) and /scan (look around).",
      "handle() is the same command switch you met in project 14.",
      "If no command arrives for 0.6 seconds, the failsafe stops everything."
    ],
    change: [],
    steps: [
      { std: "parts" },
      { title: "Give it your WiFi", html: `
        <ol><li>Open <strong>File → Sketchbook → projects → level-3-smart → 20-mission-control</strong>.</li>
        <li>At the right-hand end of the row of tabs, click the <strong>…</strong> button and choose <strong>New Tab</strong>. Name it <code>wifi_secrets.h</code>.</li>
        <li>Type these two lines into the new tab, with your real WiFi name and password:<br><code>#define WIFI_NAME "MyHomeWiFi"</code><br><code>#define WIFI_PASS "my-wifi-password"</code></li></ol>
        <p class="callout warn"><span><strong>Why a separate tab?</strong> Passwords should never sit inside code you might share. The project is set up so this one file is never included when the project is saved to GitHub.</span></p>
        <p class="note">The UNO R4 WiFi only joins 2.4 GHz WiFi networks. Most home routers have one.</p>` },
      { std: "code" },
      { title: "Start the app", html: `
        <ol><li>In the Serial Monitor, find the line <em>"Rover is online! Its address is http://…"</em> and write the address down.</li>
        <li>In the <code>robo-rover</code> folder open the <code>app</code> folder and double-click <strong>start-mission-control.command</strong>. A small black window opens. Leave it open.</li>
        <li>Chrome opens <code>http://localhost:8000</code>. Click <strong>Open Settings</strong>, type the rover's address and press <strong>Save</strong>.</li>
        <li>The chip at the top turns to <strong>Connected</strong>. Hold an arrow button, or use the arrow keys.</li></ol>
        <p class="note">Not on a Mac? Open a terminal in the <code>app</code> folder, run <code>python3 -m http.server 8000</code>, then open <code>http://localhost:8000</code> in Chrome.</p>
        <p class="note">Have the camera from project 17? Put its address in Settings too, and the video appears in the app.</p>` },
      { title: "Make it yours", html: `
        <p>The app is yours to change. Open the <code>app</code> folder in a code editor (VS Code is free). After each change, save the file and refresh the page in Chrome.</p>
        <ol><li><strong>Rename it.</strong> In <code>config.js</code>, change <code>roverName</code> to your rover's name.</li>
        <li><strong>Recolour it.</strong> In <code>style.css</code>, find <code>--accent</code> near the top and try another colour, such as <code>#2457b5</code>.</li>
        <li><strong>Change the radar blips.</strong> In <code>style.css</code>, change <code>--blip</code>.</li></ol>
        <p>Every colour is defined once at the top of <code>style.css</code>, as a <em>token</em>. Change it there and the whole app follows. That is the "one job each" habit from project 19, applied to colours.</p>` },
      { std: "test" },
      { std: "levelup" }
    ],
    doneWhen: "The app says Connected and you can drive, lift and grab from the laptop.",
    expect: "Joining WiFi MyHomeWiFi\nRover is online! Its address is http://192.168.1.42",
    tips: [
      ["It keeps printing '...still trying'", "Check the WiFi name and password in wifi_secrets.h. Capital letters matter. The network must be 2.4 GHz."],
      ["The app says 'Not connected'", "The laptop and rover must be on the same WiFi. Check the address in Settings matches the Serial Monitor exactly."],
      ["The page shows 'Start the app the right way'", "You opened the file directly. Use start-mission-control.command and the address http://localhost:8000."],
      ["The rover's address changed", "Routers sometimes hand out a new address after a restart. Read it again from the Serial Monitor."]
    ],
    challenge: ["Add a 'Dance' button: in index.html copy a key button, give it data-cmd=\"L\", then think about how you'd make a real routine.", "Show the rover's address on the OLED screen, so you don't need the Serial Monitor."],
    protip: "Ask your router to always give the rover the same address (a 'DHCP reservation'). A grown-up can set that up."
  },

  // ------------------------------------------------------------- 21
  {
    id: "21", level: "smart", num: "21", title: "Voice commands", time: "30 min", diff: 2,
    goal: "Tell the rover what to do out loud, and teach it your own command words.",
    bigIdea: "The laptop turns your voice into text. The app then looks for words it knows in that text.",
    words: ["Module"],
    parts: ["laptop"],
    steps: [
      { title: "Try it", html: `
        <ol><li>Open Mission Control (project 20) and check it says <strong>Connected</strong>.</li>
        <li>Click the orange <strong>Talk</strong> button. Chrome asks to use the microphone the first time. Choose <strong>Allow</strong>.</li>
        <li>Say <em>"go forward"</em>. The rover answers "OK: forward" and drives for about a second.</li>
        <li>Try a chain: <em>"go forward, then left, then grab"</em>.</li>
        <li>Say <em>"stop"</em> at any time. The red Stop button and the space bar also always work.</li></ol>
        <p class="note">No microphone? Type the same words in the box next to the Talk button.</p>` },
      { title: "How it works", html: `
        <ol><li><strong>Hearing.</strong> Chrome records your voice and turns it into text. That part happens on Google's computers, so it needs the internet.</li>
        <li><strong>Understanding.</strong> <code>talk.js</code> searches the text for the words in your phrases list. It finds them in the order you said them.</li>
        <li><strong>Doing.</strong> Each phrase becomes a command letter and a time. <code>drive.js</code> sends them to the rover one after another.</li></ol>
        <p>This is simple word-spotting. The rover doesn't really understand you yet. Say "please don't go forward" and it still goes forward! Project 22 fixes that with an AI.</p>
        <p class="callout warn"><span><strong>Safety net:</strong> before any spoken "forward", the app checks the distance sensor. If something is closer than 20 cm, it refuses.</span></p>` },
      { title: "Teach it new words", html: `
        <p>Open <code>app/config.js</code> and find the <code>phrases</code> list. Each row has three parts: the words to listen for, the command letter, and how long to do it in milliseconds.</p>
        <p>Add a row of your own, for example:</p>
        <p><code>["charge", "F", 2500],</code></p>
        <p>Save, refresh the page, and say <em>"charge"</em>.</p>
        <ul><li>Rows higher up win, so keep <code>"stop"</code> first.</li>
        <li>To use Hindi or another language, change <code>voiceLanguage</code> (for example <code>"hi-IN"</code>) and write your phrases in that language.</li></ul>` },
      { std: "test" },
      { std: "levelup" }
    ],
    doneWhen: "The rover obeys a voice command that you invented yourself.",
    tips: [
      ["The Talk button is grey", "Voice needs Chrome or Edge, opened at http://localhost:8000. It doesn't work from a phone on this setup."],
      ["'The microphone is blocked'", "Click the icon at the left of the address bar and allow the microphone."],
      ["It hears the wrong words", "Speak a little slower, move closer to the laptop, and choose command words that sound different from each other."]
    ],
    challenge: ["Add a 'spin around' phrase that turns the rover a full circle. How many milliseconds does that take?", "Add commands in a second language."]
  },

  // ------------------------------------------------------------- 22
  {
    id: "22", level: "smart", num: "22", title: "AI brain", time: "45 min", diff: 3,
    goal: "Give the rover an AI brain, so it can answer questions and plan its own moves.",
    bigIdea: "An AI model turns your sentence into a plan. Our app checks the plan before the rover acts on it.",
    words: ["API key", "Interface"],
    parts: ["laptop"],
    steps: [
      { title: "A grown-up gets the key", html: `
        <p>This step is for a parent or guardian. Google's rules say the account that makes the key must belong to an adult.</p>
        <ol><li>Go to <strong>aistudio.google.com</strong> and sign in with a Google account.</li>
        <li>Choose <strong>Get API key</strong> and create a key. Copy it.</li>
        <li>In Mission Control open <strong>Settings</strong>, paste it into <strong>Gemini API key</strong> and press <strong>Save</strong>.</li></ol>
        <p class="callout warn"><span><strong>Good to know:</strong> the free tier has a daily limit, and the limits and model names change from time to time. On the free tier, Google may use what is typed or said to improve its products, so don't share names, addresses or other private details with the rover. Never paste the key into a project file.</span></p>
        <p class="note">If the rover says the model was not found, look up the current free model name in AI Studio and type it into <strong>AI model</strong> in Settings.</p>` },
      { title: "Ask it things", html: `
        <ol><li>Press <strong>Talk</strong> and ask: <em>"Why is the sky blue?"</em></li>
        <li>Ask about itself: <em>"How far is the wall in front of you?"</em> The app quietly tells the AI what the distance sensor reads, so it can answer.</li>
        <li>Now give it a job: <em>"Turn around and then come back a little."</em></li></ol>
        <p>The AI can plan moves that were never in your phrases list. It understands "don't", "a little" and "twice" too.</p>` },
      { title: "How it works", html: `
        <ol><li><code>talk.js</code> first checks your own command words. They are free and instant. Anything else goes to <code>brain.js</code>.</li>
        <li><code>brain.js</code> sends three things to Gemini: the rover's <strong>personality</strong>, the <strong>rules</strong> for answering, and the last few messages of the chat.</li>
        <li>The rules tell the AI to answer in a strict shape: what to <code>say</code>, and a list of <code>moves</code>.</li>
        <li>Before anything moves, the app checks the plan: only command letters it knows, at most 8 moves, at most 3 seconds each.</li></ol>
        <p><strong>Why check?</strong> An AI can make mistakes or invent things. Our code, not the AI, has the final say over the motors. That is the "check what comes from outside" habit from project 19.</p>` },
      { title: "Change its personality", html: `
        <p>Open <code>app/config.js</code> and find <code>personality</code>. This text is read by the AI before every answer. Rewrite it! Some ideas:</p>
        <ul><li>A grumpy pirate rover who complains about carpets.</li>
        <li>A science teacher who ends every answer with a quiz question.</li>
        <li>A rover that answers only in rhymes.</li></ul>
        <p>Save, refresh the page and talk to it again.</p>` },
      { std: "test" },
      { std: "levelup" }
    ],
    doneWhen: "The rover answers a question out loud, and carries out a plan you never taught it.",
    tips: [
      ["'The AI key was not accepted'", "Copy the key again in AI Studio and paste it into Settings. Check there are no spaces around it."],
      ["'The free AI limit is used up'", "Wait a minute and try again. If it happens all day, the daily free limit is reached. It resets the next day."],
      ["'The AI model … was not found'", "Model names change. Find the current free model in AI Studio and type it into Settings."],
      ["It talks but doesn't move", "Ask clearly for a movement, such as 'drive forward for two seconds'. It only moves when asked."]
    ],
    challenge: ["Make the AI scan the room and then describe what it found. (You will need to send the scan to the AI in brain.js.)", "Give the rover a memory of your favourite colour that lasts after a refresh. Which module should store it?"],
    protip: "Prefer no account and full privacy? A program called Ollama runs a small AI on the laptop itself. Only brain.js would need to change."
  },

  // ------------------------------------------------------------- 23
  {
    id: "23", level: "smart", num: "23", title: "Radar", time: "45 min", diff: 3,
    goal: "Sweep the distance sensor from side to side and draw what the rover sees.",
    bigIdea: "One distance is a dot. Many distances at known angles make a picture.",
    words: ["Server"],
    parts: ["servo", "hcsr04", "jumpers"],
    wiring: [
      { label: "Scanner servo", part: "servo", conns: [["Brown", "GND", "black"], ["Red", "5V", "red"], ["Orange", "D0", "orange"]] },
      { label: "Ultrasonic sensor (riding on the servo)", part: "hcsr04", conns: [["VCC", "5V", "red"], ["Trig", "D2", "yellow"], ["Echo", "D3", "green"], ["GND", "GND", "black"]] }
    ],
    wireNote: "Unplug the HC-05 Bluetooth module first. The servo takes over pin D0, and Mission Control uses WiFi anyway.",
    steps: [
      { std: "parts" },
      { std: "wire" },
      { title: "Mount the scanner", html: `
        <ol><li>Fix the servo at the front of the rover, with its shaft pointing up. Double-sided foam tape works well.</li>
        <li>Switch the rover on. The servo turns to its middle position (90°) and waits.</li>
        <li>Now push the white servo arm onto the shaft so it points <strong>straight ahead</strong>.</li>
        <li>Stick the ultrasonic sensor onto the arm, facing forward. Leave its wires loose enough to swing both ways.</li></ol>
        <p class="note">No new code! The project 20 sketch already knows how to scan.</p>` },
      { title: "Scan the room", html: `
        <ol><li>In Mission Control press <strong>Scan the room</strong>. The sensor sweeps across in about three seconds.</li>
        <li>Orange dots appear on the radar. Each dot is one measurement: its direction is the servo's angle and its distance from the centre is the distance in centimetres.</li>
        <li>Put a box in front of the rover and scan again. Find the box in the picture.</li></ol>
        <p>Left and right swapped? Set <code>radarFlip: true</code> in <code>config.js</code>.</p>
        <p><strong>Why the dots are fuzzy:</strong> the ultrasonic sensor hears echoes from a wide cone, about 15° to each side. So a thin chair leg looks like a wide wall. The Enhanced project fixes this with a laser.</p>` },
      { std: "test" },
      { std: "levelup" }
    ],
    doneWhen: "You can place a box somewhere in front of the rover and find it on the radar.",
    tips: [
      ["The servo buzzes or the rover restarts", "The servo needs steady power. Charge the 18650 cells, and check the red wire is on 5V."],
      ["'The rover did not answer'", "A scan takes about 3 seconds. Check the app still says Connected, then try again."],
      ["Everything shows as far away", "Check Trig is on D2 and Echo on D3, and that the sensor faces forward, not up."]
    ],
    challenge: ["Say 'scan' or 'look around' to start a scan by voice.", "Make the rover turn towards the most open direction after a scan. Which module should decide that?"],
    protip: "Scanning while standing still works well. Mapping while driving is much harder, because the rover doesn't know exactly how far it has moved."
  },

  // ------------------------------------------------------------- ENHANCED
  {
    id: "e1", level: "enhanced", num: "E1", title: "Laser radar", time: "1 hour", diff: 3,
    folder: "projects/level-3-smart/20-mission-control",
    goal: "Swap the ultrasonic sensor for a laser sensor and get a sharper, faster radar.",
    bigIdea: "A narrow beam sees fine detail. A wide beam smears it.",
    words: ["Lidar", "I2C"],
    parts: ["vl53", "servo", "jumpers"],
    shop: {
      note: "Prices are from robu.in snapshots. Check them on the live site.",
      items: [
        ["VL53L0X laser distance sensor module (GY-530 type)", 1, "₹119–249", "The laser eye"],
        ["Female–female jumper wires", 4, "in your spares", "Four wires to the board"],
        ["Double-sided foam tape", 1, "in your spares", "To fix the sensor on the servo arm"]
      ]
    },
    wiring: [
      { label: "Laser sensor (riding on the servo)", part: "vl53", conns: [["VIN", "5V", "red"], ["GND", "GND", "black"], ["SCL", "SCL", "yellow"], ["SDA", "SDA", "green"]] }
    ],
    wireNote: "Take the ultrasonic sensor off the servo arm and stick the laser sensor there. Its small black chip faces forward. The servo stays on D0.",
    explain: [
      "USE_LASER is a switch at the top of the sketch. 0 means ultrasonic, 1 means laser.",
      "When it is 1, lookCm() asks the laser for a distance in millimetres and divides by 10.",
      "Everything else, including the app, stays the same. That is what a good door (interface) buys you."
    ],
    change: [["#define USE_LASER 0", "Change the 0 to 1."]],
    steps: [
      { std: "parts" },
      { std: "wire" },
      { title: "Install the laser's library", html: `
        <ol><li>In the Arduino IDE open the <strong>Library Manager</strong>.</li>
        <li>Search <code>VL53L0X</code> and install <strong>VL53L0X by Pololu</strong>.</li></ol>` },
      { std: "code" },
      { title: "Tune the radar", html: `
        <p>The laser sees less far than the ultrasonic sensor, so zoom the radar in. In <code>app/config.js</code> set:</p>
        <p><code>radarMaxCm: 120,</code></p>
        <p>Refresh Mission Control and scan. Compare the picture with your ultrasonic one: edges are crisper, and the sweep is about twice as fast.</p>
        <p>Want more detail? In the sketch, change <code>SCAN_STEP</code> from 10 to 5 to measure twice as many angles.</p>` },
      { std: "test" },
      { std: "levelup" }
    ],
    doneWhen: "A chair leg shows up on the radar as a small dot, not a wide wall.",
    expect: "Rover is online! Its address is http://192.168.1.42",
    tips: [
      ["'Laser sensor not found!'", "SDA and SCL are probably swapped, or the sensor has no power."],
      ["Everything reads as far away", "The laser reaches only about 1.2 m in this mode. Move things closer, and keep it out of direct sunlight."],
      ["Error: VL53L0X.h: No such file", "Install the VL53L0X library by Pololu."]
    ],
    challenge: ["Keep both sensors: laser for the radar, ultrasonic for the 'something is in the way' check.", "Do two sweeps and average them for a steadier picture."],
    protip: "The VL53L1X reaches about 4 metres and uses almost the same wiring."
  },

  // ------------------------------------------------------------- PRO
  {
    id: "p1", level: "pro", num: "P1", title: "360° lidar roadmap", time: "several weekends", diff: 4,
    goal: "Understand what a real room-mapping robot needs, and plan the upgrade.",
    bigIdea: "To draw a map, a robot must know two things at once: what is around it, and where it is.",
    words: ["Lidar", "Odometry", "RAM"],
    parts: ["lidar", "pi"],
    shop: {
      note: "This is a big purchase. Do projects 23 and E1 first. Prices are approximate. The lidar prices are from robu.in snapshots, and the others are estimates to check.",
      items: [
        ["360° lidar: RPLidar C1 (≈ ₹8,495) or RPLidar A1M8 (≈ ₹9,298)", 1, "≈ ₹8,500–9,300", "The spinning eye. It comes with a USB adapter."],
        ["Raspberry Pi 4 or 5, 4 GB", 1, "≈ ₹5,500–7,500", "The big brain"],
        ["microSD card, 32 GB or more", 1, "≈ ₹400–600", "The Pi's hard drive"],
        ["5 V 3 A power for the Pi (power bank or buck converter)", 1, "≈ ₹500–1,200", "The Pi needs much more power than the Arduino"],
        ["USB cable, Pi to Arduino", 1, "you have it", "So the Pi can give the Arduino orders"]
      ]
    },
    steps: [
      { std: "parts" },
      { title: "Read this first", html: `
        <p class="callout warn"><span><strong>This project is a roadmap, not a recipe.</strong> Its steps have not been tested on this rover, and there is no ready-made code for it in this project. It is here so you know where the journey leads.</span></p>
        <p>A 360° lidar measures thousands of points every second. The Arduino's 32,768 bytes of memory can't even hold one second of that. So the Pro rover has two brains:</p>
        <ul><li>The <strong>Raspberry Pi</strong> reads the lidar, builds the map and decides where to go.</li>
        <li>The <strong>Arduino</strong> keeps doing what it is good at: running the motors, exactly on time.</li></ul>
        <p>This "big brain plus small brain" design is how most real robots are built.</p>` },
      { title: "First: see a scan on the laptop", html: `
        <p>Before putting anything on the rover, get to know the lidar on your desk.</p>
        <ol><li>Plug the lidar into the laptop with its USB adapter.</li>
        <li>Install the viewer program from the lidar maker (the lidar's manual has the link).</li>
        <li>Watch the outline of your room appear and update live. Walk around and find yourself in it.</li></ol>
        <p>Compare it with your servo radar from project 23: the idea is the same, but this one measures all around, many times a second.</p>` },
      { title: "Then: the Pi on the rover", html: `
        <ol><li>Set up the Raspberry Pi with its operating system and connect it to your WiFi.</li>
        <li>Mount the lidar on top of the rover, with a clear view all round, and plug it into the Pi.</li>
        <li>Connect the Pi to the Arduino with a USB cable. The Pi sends the same one-letter commands the app does (<code>F</code>, <code>L</code>, <code>S</code>…). The Arduino sketch needs a few lines to read them from <code>Serial</code>.</li>
        <li>Install <strong>ROS 2</strong>, the free software real robots use, with the driver for your lidar and a mapping tool called <strong>slam_toolbox</strong>.</li></ol>
        <p class="note">Each of these steps is a project in itself, with good guides online. Take them one at a time.</p>` },
      { title: "The hard part: where am I?", html: `
        <p>To add a new scan to the map, the robot must know how far it moved since the last one. That is called <strong>odometry</strong>.</p>
        <p>Our excavator has no sensors on its tracks, and tracks slip when they turn. So the rover can only guess how far it went. Two ways forward:</p>
        <ul><li><strong>Scan matching:</strong> the mapping software compares each new scan with the last and works out the movement from that. It works in rooms with plenty of walls and furniture, if the rover drives slowly.</li>
        <li><strong>Add wheel encoders:</strong> small sensors that count how far each track's wheel has turned. More work, much better maps.</li></ul>
        <p>If your map comes out smeared or doubled, that is not a failure. It is the most famous hard problem in robotics, and it has a name: <strong>SLAM</strong>.</p>` }
    ],
    doneWhen: "You can explain why this rover needs two brains, and what odometry is."
  }
);
