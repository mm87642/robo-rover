# Project 17 · Camera eye (ESP32-CAM)

The ESP32-CAM is a **second tiny computer** with its own camera and WiFi.
It streams live video to your phone while the UNO R4 drives.

## One-time setup

1. In the Arduino IDE, open **Settings** and paste this into
   **Additional boards manager URLs**:
   ```
   https://espressif.github.io/arduino-esp32/package_esp32_index.json
   ```
2. **Boards Manager** → search **esp32** → install **esp32 by Espressif Systems**.
3. Push the ESP32-CAM onto the **ESP32-CAM-MB** programmer board and plug it in
   with a micro-USB cable.
4. Choose board **AI Thinker ESP32-CAM** and its port.

## Upload the camera code

1. Open **File → Examples → ESP32 → Camera → CameraWebServer**.
2. In the `CameraWebServer` tab:
   - make sure **only** `#define CAMERA_MODEL_AI_THINKER` is un-commented
     (put `//` in front of every other `CAMERA_MODEL_...` line).
   - type your home WiFi name and password into `ssid` and `password`.
3. Upload. If it fails, hold the **IO0** button on the MB board, press
   **RST**, let go of IO0, and upload again.
4. Open the Serial Monitor at **115200** and press **RST**. It prints an
   address like `http://192.168.1.23`.
5. Open that address on your phone (on the same home WiFi) and press
   **Start Stream**. 🎥

## Put it on the rover

1. Take the camera off the MB board.
2. Wire it: **5V** → UNO R4 **5V**, **GND** → **GND**.
3. Mount it facing forward. Hot glue or double-sided tape is fine.

> The camera uses your **home WiFi**, but project 14 creates its own
> **RoboRover** WiFi. To use both together, change project 14 to join your
> home WiFi too. That's a great challenge (hint: `WiFi.begin(ssid, pass)`
> instead of `WiFi.beginAP`).

## Try this next

- Use the SG90 servo from the kit to **pan the camera** left and right.
- Turn on the ESP32-CAM's built-in flash LED to drive in the dark.
