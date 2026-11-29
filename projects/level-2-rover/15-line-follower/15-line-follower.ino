// =====================================================================
//  Project 15 - Line follower
//  Goal: the rover follows a black tape line on a light floor by itself.
//
//  Build a track: black electrical tape (2 cm wide) on a light floor or
//  white chart paper. Start with big gentle curves.
//
//  Wiring (each TCRT5000 module):  VCC -> 5V   GND -> GND
//     left sensor D0 -> A2        right sensor D0 -> A3
//  Mount both at the front, pointing down, ~1 cm above the floor,
//  about 3 cm apart so the tape fits BETWEEN them.
//
//  STEP 1 - check the sensors: set TEST_SENSORS = true, upload, open the
//  Serial Monitor and slide paper / tape under each sensor. Turn the
//  little blue knob on each module until it flips cleanly. If "LINE"
//  shows on white, change IR_ON_LINE in RoverKit.h to LOW.
//  STEP 2 - set TEST_SENSORS = false and let it drive!
// =====================================================================
#include <RoverKit.h>

const bool TEST_SENSORS = true;   // <-- change to false to drive
const int SPEED = 150;            // slow first! raise it when it works
const int TURN_BACK = -60;        // inside track speed while turning

Rover rover;

void setup() {
  Serial.begin(115200);
  rover.begin();
  Serial.println(TEST_SENSORS ? "Sensor test mode" : "Driving in 3 s...");
  if (!TEST_SENSORS) delay(3000);
}

void loop() {
  bool left = rover.leftOnLine();
  bool right = rover.rightOnLine();

  if (TEST_SENSORS) {
    Serial.print("left: ");
    Serial.print(left ? "LINE " : "floor");
    Serial.print("   right: ");
    Serial.println(right ? "LINE " : "floor");
    delay(200);
    return;
  }

  if (!left && !right)      rover.tracks.forward(SPEED);             // line is between us
  else if (left && !right)  rover.tracks.drive(TURN_BACK, SPEED);    // line drifted left
  else if (!left && right)  rover.tracks.drive(SPEED, TURN_BACK);    // line drifted right
  else                      rover.tracks.stop();                     // both on black = finish!
}
