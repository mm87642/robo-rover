// =====================================================================
//  Project 16 - Obstacle avoider
//  Goal: the rover explores the room by itself and never crashes.
//
//  Wiring: HC-SR04 on the FRONT of the rover:
//     VCC -> 5V   GND -> GND   Trig -> D2   Echo -> D3
//
//  The "brain":
//     path clear?  -> drive forward
//     wall ahead?  -> stop, reverse a bit, turn a random way, try again
//
//  Try this next:
//   * Look both ways before turning (spin left, measure, spin right,
//     measure, then go the clearer way).
//   * Show the distance on the OLED (project 03 code!).
// =====================================================================
#include <RoverKit.h>

const int SPEED = 170;
const long SAFE_CM = 25;      // closer than this = obstacle

Rover rover;

void setup() {
  Serial.begin(115200);
  rover.begin();
  randomSeed(analogRead(A5));
  Serial.println("Exploring in 3 seconds...");
  delay(3000);
}

void loop() {
  long cm = rover.distanceCm();
  Serial.print(cm);
  Serial.println(" cm");

  if (cm > SAFE_CM) {
    rover.tracks.forward(SPEED);
  } else {
    rover.tracks.stop();
    delay(200);
    rover.tracks.backward(SPEED);
    delay(400);
    if (random(2) == 0) rover.tracks.spinLeft(SPEED);
    else                rover.tracks.spinRight(SPEED);
    delay(random(300, 700));
    rover.tracks.stop();
  }
  delay(60);
}
