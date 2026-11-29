// =====================================================================
//  Project 11 - Track test
//  Goal: check both tracks spin the right way.
//
//  SAFETY: put the rover on a box/book so the tracks spin in the AIR.
//
//  Wiring: see docs/02-wiring.md (L298N #1 -> D4..D9).
//
//  What should happen (watch + read the Serial Monitor at 115200):
//    forward -> backward -> spin left -> spin right -> stop, repeat.
//  If a track goes the wrong way, un-comment the matching
//  setReversed(true) line below. No need to swap wires!
// =====================================================================
#include <RoverKit.h>

Rover rover;

void step(const char* name) {
  Serial.println(name);
  delay(1500);
  rover.tracks.stop();
  delay(500);
}

void setup() {
  Serial.begin(115200);
  rover.begin();
  // rover.tracks.left.setReversed(true);
  // rover.tracks.right.setReversed(true);
  Serial.println("Track test starts in 3 seconds. Rover on a box?");
  delay(3000);
}

void loop() {
  rover.tracks.forward(180);   step("FORWARD (both tracks push the rover ahead)");
  rover.tracks.backward(180);  step("BACKWARD");
  rover.tracks.spinLeft(180);  step("SPIN LEFT (left back, right forward)");
  rover.tracks.spinRight(180); step("SPIN RIGHT");
  Serial.println("--- pause ---");
  delay(3000);
}
