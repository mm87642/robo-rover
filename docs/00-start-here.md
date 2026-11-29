# 00 · Set up your laptop

Do this once. It takes about 20 minutes.

## 1. Install the Arduino IDE

Download **Arduino IDE 2** from <https://www.arduino.cc/en/software> and
install it.

## 2. Add the UNO R4 board

1. Open the Arduino IDE.
2. Click the **Boards Manager** icon (second icon on the left).
3. Search **`UNO R4`** and install **Arduino UNO R4 Boards**.

## 3. Point the IDE at this folder ⭐ important

This is what lets every rover project find the RoverKit library.

1. **File → Preferences** (on a Mac: **Arduino IDE → Settings**).
2. Set **Sketchbook location** to this `robo-rover` folder.
3. Click **OK** and **restart** the Arduino IDE.

Now **File → Sketchbook** shows all the projects.

## 4. Install the libraries

Click the **Library Manager** icon (third icon on the left) and install:

| Search for | Install | Used by |
|---|---|---|
| `Adafruit SSD1306` | Adafruit SSD1306 (say **Install all** when asked) | OLED projects |
| `MFRC522` | MFRC522 by GithubCommunity | RFID |
| `Keypad` | Keypad by Mark Stanley | Keypad safe |
| `ArduinoGraphics` | ArduinoGraphics | LED matrix text |
| `Servo` | Servo | Keypad safe |

## 5. Your first upload

1. Plug the UNO R4 WiFi into the laptop with the USB-C cable.
2. At the top, choose the board **Arduino UNO R4 WiFi** and its port.
3. Open **File → Sketchbook → projects → level-1-desk → 01-hello-matrix**.
4. Click **Upload** (the → arrow).
5. Watch the LED matrix scroll **Hello Rover!** 🎉

If you see an error, look in [troubleshooting](troubleshooting.md).

## 6. The Serial Monitor: your robot's voice

Most projects print messages. Open **Tools → Serial Monitor** and set the
speed in the bottom-right corner to **115200 baud**.

➡️ Next: **[Safety rules](01-safety.md)**
