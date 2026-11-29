# 02 · Rover wiring (the master map)

This is the wiring for the **finished rover**. It matches
`libraries/RoverKit/src/RoverKit.h` exactly. If you change one, change the other.

## Power plan

```
 Excavator battery (7.4 V) ──► +12V / VS on ALL three L298N boards  (motors)
                                (keep each L298N's 5V jumper ON)

 2 × 18650 holder (7.4 V) ───► UNO R4 WiFi  VIN   (board + sensors)
                               UNO R4 5V  ──► ESP32-CAM 5V, sensors' VCC

 ALL the GNDs joined together:  both batteries, the board, every L298N, the ESP32-CAM
```

Two batteries means the motors can't drop the voltage and reset the board.

## Pin map: UNO R4 WiFi

| Board pin | Goes to | Part |
|---|---|---|
| D0 (RX) | HC-05 **TXD**, or the **scanner servo** signal from project 23 on (unplug the HC-05) | Bluetooth / radar |
| D1 (TX) | HC-05 **RXD**, through the 1k/2k divider | Bluetooth |
| D2 | Trig | HC-SR04 ultrasonic |
| D3 | Echo | HC-SR04 ultrasonic |
| D4 | IN1 | L298N #1: left track |
| D5 (PWM) | ENA (remove the jumper) | L298N #1: left track speed |
| D6 (PWM) | ENB (remove the jumper) | L298N #1: right track speed |
| D7 | IN2 | L298N #1: left track |
| D8 | IN3 | L298N #1: right track |
| D9 | IN4 | L298N #1: right track |
| D10 | IN1 | L298N #2: arm **base** |
| D11 | IN2 | L298N #2: arm **base** |
| D12 | IN3 | L298N #2: arm **boom** |
| D13 | IN4 | L298N #2: arm **boom** |
| A0 | IN1 | L298N #3: **claw** |
| A1 | IN2 | L298N #3: **claw** |
| A2 | D0 | IR line sensor, left |
| A3 | D0 | IR line sensor, right |
| SDA / SCL | SDA / SCL | OLED (optional dashboard) |

Leave the **ENA/ENB jumpers ON** for L298N #2 and #3. The arm motors run at
full power and only need direction.

## Pins are full! What next?

Every pin is used. To add more parts later you can:

- use I2C parts (OLED, sensors). Many of them share the SDA/SCL pins.
- move a job to the **ESP32-CAM**, which is a second computer with WiFi.
- add a **PCF8574 I2C expander** (about ₹100) for 8 extra pins.

That's a great Level 3 challenge.
