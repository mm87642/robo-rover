// =====================================================================
//  Project 13 - Drive with your phone over Bluetooth (HC-05)
//
//  Phone app (Android only - iPhones can't talk to HC-05; use project 14):
//    "Arduino Bluetooth RC Car" (Play Store). Pair with HC-05, PIN 1234.
//
//  Wiring (HC-05 -> board):
//    VCC -> 5V    GND -> GND    TXD -> D0 (RX)
//    RXD -> D1 (TX) THROUGH A VOLTAGE DIVIDER:
//         D1 ---[1k]---+---[2k]--- GND        (2k = two 1k in series)
//                      |
//                    HC-05 RXD
//    (HC-05 listens at 3.3 V; the board talks at 5 V.)
//
//  App buttons -> what the rover does:
//    arrows            = drive        (diagonals = gentle curves)
//    0..9 / q slider   = speed
//    front lights (W)  = boom UP     while on
//    back lights  (U)  = boom DOWN   while on
//    horn         (V)  = claw CLOSE  while on
//    extra        (X)  = claw OPEN   while on
//  Challenge: there is no button for the base yet - can you add one?
// =====================================================================
#include <RoverKit.h>

Rover rover;
int speed = 200;

// Safety: stop if no message arrives for this many ms. 0 = off.
// Turn it on (e.g. 1000) if your app keeps sending while you hold a button.
const unsigned long FAILSAFE_MS = 0;
unsigned long lastMessage = 0;

void handle(char c) {
  switch (c) {
    case 'F': rover.tracks.forward(speed);   break;
    case 'B': rover.tracks.backward(speed);  break;
    case 'L': rover.tracks.spinLeft(speed);  break;
    case 'R': rover.tracks.spinRight(speed); break;
    case 'G': rover.tracks.drive(speed / 3, speed);   break;  // forward-left
    case 'I': rover.tracks.drive(speed, speed / 3);   break;  // forward-right
    case 'H': rover.tracks.drive(-speed / 3, -speed); break;  // back-left
    case 'J': rover.tracks.drive(-speed, -speed / 3); break;  // back-right
    case 'S': rover.tracks.stop(); break;

    case 'W': rover.arm.boom.run(255);  break;
    case 'U': rover.arm.boom.run(-255); break;
    case 'w': case 'u': rover.arm.boom.stop(); break;
    case 'V': rover.arm.grip.run(255);  break;
    case 'X': rover.arm.grip.run(-255); break;
    case 'v': case 'x': rover.arm.grip.stop(); break;

    case 'q': speed = 255; break;
    case 'D': rover.stopEverything(); break;   // app "disconnect" signal
    default:
      if (c >= '0' && c <= '9') speed = map(c - '0', 0, 9, 80, 240);
      break;
  }
}

void setup() {
  Serial.begin(115200);   // USB, for messages to the computer
  Serial1.begin(9600);    // HC-05 (pins D0/D1)
  rover.begin();
  Serial.println("Waiting for Bluetooth commands...");
}

void loop() {
  while (Serial1.available()) {
    char c = Serial1.read();
    Serial.print(c);       // watch the commands arrive in Serial Monitor
    handle(c);
    lastMessage = millis();
  }
  if (FAILSAFE_MS > 0 && millis() - lastMessage > FAILSAFE_MS) {
    rover.stopEverything();
  }
}
