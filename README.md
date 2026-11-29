# 🤖 Robo Rover

A tracked excavator robot you build, wire and program yourself, driven by an
**Arduino UNO R4 WiFi**.

By the end it will:

- 🚜 drive on metal tracks and pick things up with its claw
- 📱 be controlled from a phone over **Bluetooth** and **WiFi**
- 👀 avoid walls by itself and follow a black line
- 🎥 stream live video from its own camera

You start small on the desk, then build the rover piece by piece. Every
project is one folder with one sketch, and every sketch starts with a comment
box that tells you the goal, the parts and the wiring.

---

## 🖥️ The picture tutorial (start here!)

Double-click **`tutorial/index.html`** to open it in your browser. It has a drawing
of every part, explains what each one does and why the rover needs it, shows
wiring you can tick off wire by wire, and remembers which projects you've finished.

After changing `tutorial/src/data.js` or any sketch, rebuild it with:

```
python3 tutorial/build.py
```

## 🚦 The same guide as plain text

1. **[Set up your laptop](docs/00-start-here.md)** (about 20 minutes, do this once)
2. **[Safety rules](docs/01-safety.md)**: read them before you touch a battery
3. **[Level 1: desk projects](docs/03-level-1-desk.md)**: learn each part on its own
4. **[Level 2: build the rover](docs/04-level-2-rover.md)**: put it all together
5. **[Add your own project](docs/05-add-a-project.md)**: the best part 🚀

When something doesn't work, look in **[Troubleshooting](docs/troubleshooting.md)**.

---

## 🗺️ Project map

Tick each one off as you finish it. Edit this file and change `[ ]` to `[x]`.

### Level 1: desk (ELEGOO kit only)

| Done | # | Project | You learn |
|---|---|---|---|
| [ ] | 01 | [Hello LED matrix](projects/level-1-desk/01-hello-matrix) | uploading code |
| [ ] | 02 | [OLED screen](projects/level-1-desk/02-oled-hello) | I2C displays |
| [ ] | 03 | [Distance meter](projects/level-1-desk/03-distance-meter) | ultrasonic "eyes" |
| [ ] | 04 | [RFID reader](projects/level-1-desk/04-rfid-reader) | reading cards |
| [ ] | 05 | [Keypad safe](projects/level-1-desk/05-keypad-safe) | keypad + servo + buzzer |
| [ ] | 06 | [Room intruder alarm](projects/level-1-desk/06-pir-room-alarm) | motion sensor |

### Level 2: rover

| Done | # | Project | You learn |
|---|---|---|---|
| [ ] | 10 | [Explore the excavator](docs/04-level-2-rover.md#10-explore-the-excavator) | how motors work |
| [ ] | 11 | [Track test](projects/level-2-rover/11-track-test) | motor drivers |
| [ ] | 12 | [Arm test](projects/level-2-rover/12-arm-test) | controlling the arm |
| [ ] | 13 | [Bluetooth drive](projects/level-2-rover/13-bluetooth-drive) | phone control (Android) |
| [ ] | 14 | [WiFi drive](projects/level-2-rover/14-wifi-drive) | your own web page |
| [ ] | 15 | [Line follower](projects/level-2-rover/15-line-follower) | autonomous driving |
| [ ] | 16 | [Obstacle avoider](projects/level-2-rover/16-obstacle-avoider) | robot "brains" |
| [ ] | 17 | [Camera eye](projects/level-2-rover/17-camera-eye) | live video (ESP32-CAM) |

### Level 3: smart rover (free, with the parts you have)

| Done | # | Project | You learn |
|---|---|---|---|
| [ ] | 19 | How apps are built (tutorial lesson) | modules, memory, storage, safety nets |
| [ ] | 20 | [Mission Control app](projects/level-3-smart/20-mission-control) + [`app/`](app) | servers, building an app |
| [ ] | 21 | Voice commands | speech to text, your own command words |
| [ ] | 22 | AI brain (Gemini free tier) | API keys, checking an AI's plan |
| [ ] | 23 | Radar | servo sweep, drawing sensor data |

### Enhanced and Pro (each has its own shopping list in the tutorial)

| Done | # | Project | Extra parts |
|---|---|---|---|
| [ ] | E1 | Laser radar | VL53L0X laser sensor (about ₹119–249) |
| [ ] | P1 | 360° lidar roadmap (a guide, not tested code) | 360° lidar + Raspberry Pi |

### Your ideas

| Done | # | Project | You learn |
|---|---|---|---|
| [ ] | 30 | *your project here* | see [how to add one](docs/05-add-a-project.md) |

---

## 📁 What's in this folder

```
robo-rover/
├── README.md              ← you are here
├── docs/                  ← step-by-step guides
├── tutorial/              ← the picture tutorial (open index.html)
├── app/                   ← Mission Control: the laptop app that drives the rover
│   ├── config.js          ← your choices: name, voice commands, AI personality
│   └── js/                ← nine small modules, one job each
├── projects/
│   ├── level-1-desk/      ← one folder per desk project
│   ├── level-2-rover/     ← one folder per rover project
│   ├── level-3-smart/     ← the Mission Control firmware
│   └── template/          ← copy this to start a new project
└── libraries/
    └── RoverKit/          ← the rover's pin map + helpers, shared by all rover projects
```

The **RoverKit** library is the rover's "wiring diagram in code". Rover
projects just write `#include <RoverKit.h>` and then
`rover.tracks.forward()`, `rover.arm.grip.run(255)` or `rover.distanceCm()`.
Change a pin once in `libraries/RoverKit/src/RoverKit.h` and every project
follows.

## 🧰 Parts

See **[docs/parts.md](docs/parts.md)**.
