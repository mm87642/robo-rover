# 05 · Add your own project

This project is built to grow. Adding a project takes four steps:

1. **Copy** the folder `projects/template` and paste it into the right level folder.
2. **Rename** the folder **and** the `.ino` file inside it to the same name, for example:
   ```
   projects/level-3-ideas/20-rfid-ignition/20-rfid-ignition.ino
   ```
   (The Arduino IDE insists that the folder name and the file name match.)
3. **Fill in the comment box** at the top: goal, parts, wiring, ideas.
4. **Add a row** to the project map in the main [README](../README.md).

### Rules that keep things tidy

- Rover projects use `#include <RoverKit.h>` and **never hard-code motor pins**.
- If you add a new part to the rover, add its pin to `RoverKit.h` **and** to
  [the wiring map](02-wiring.md).
- Save your work with git (or ask a grown-up to):
  ```
  git add .
  git commit -m "Project 20: RFID ignition key"
  ```

## 💡 Project ideas

| Idea | Uses | Difficulty |
|---|---|---|
| RFID ignition key: the rover only drives after you scan your card | RFID, Level 2 | ⭐⭐ |
| OLED dashboard: speed, distance, battery | OLED, I2C | ⭐⭐ |
| "Look both ways" obstacle avoider | ultrasonic, servo | ⭐⭐ |
| Record & replay: record arm moves, then repeat them | arm, arrays | ⭐⭐⭐ |
| Parking sensor that beeps faster as it gets closer | ultrasonic, buzzer | ⭐ |
| Night patrol: PIR detects movement, rover drives there | PIR, tracks | ⭐⭐⭐ |
| Joystick remote: a 2nd Arduino sends joystick moves over WiFi | joystick, WiFi | ⭐⭐⭐⭐ |
| Tilt to drive: the motion sensor turns your hand into a steering wheel | GY-6500, WiFi | ⭐⭐⭐⭐ |
| Line follower + obstacle stop | IR, ultrasonic | ⭐⭐ |
