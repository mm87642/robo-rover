# Troubleshooting

| Problem | Try this |
|---|---|
| **Upload fails / "port not found"** | Use a different USB-C cable (some only charge). Choose the port again under **Tools → Port**. Double-press the board's RESET button, then upload. |
| **Upload fails on the Bluetooth project** | Unplug the wire on **D0** while uploading, then plug it back in. |
| **`RoverKit.h: No such file`** | The Sketchbook location isn't set to the `robo-rover` folder. See [setup step 3](00-start-here.md), then restart the IDE. |
| **`Adafruit_SSD1306.h: No such file`** (or similar) | That library isn't installed. See [setup step 4](00-start-here.md). |
| **Serial Monitor shows rubbish characters** | Set the speed to **115200** baud. |
| **OLED stays black** | SDA and SCL are swapped, or the screen needs address `0x3D` instead of `0x3C`. |
| **RFID never reads a card** | Is it on **3.3 V**? Check all 7 wires. Hold the card flat and close. |
| **A track or arm motor goes the wrong way** | Use `setReversed(true)` (see projects 11 and 12). No need to re-wire. |
| **Rover resets / goes crazy when the motors start** | A missing **common GND**, or a flat battery. Charge the batteries and check that every GND is connected. |
| **Motors hum but don't move** | Raise the speed (try 200+). Charge the excavator battery. |
| **Can't see the "RoboRover" WiFi** | Wait 10 seconds after power-on. Is project 14 the code on the board? |
| **Phone joins WiFi but the page won't load** | Type `http://192.168.4.1` exactly. Turn off mobile data for a moment. |
| **Bluetooth app won't connect** | Pair the HC-05 in Android settings first (PIN `1234`), then connect from the app. iPhones can't use the HC-05: use project 14. |
| **Line follower spins in circles** | Run sensor test mode. Turn the blue knobs. Maybe change `IR_ON_LINE`. |

Still stuck? Explain the problem out loud to someone. Half the time you'll
spot the bug while explaining. 🦆
