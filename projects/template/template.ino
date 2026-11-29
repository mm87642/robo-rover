// =====================================================================
//  Project NN - <Your project name>
//  Goal: <one sentence: what will it do?>
//
//  Parts: <list them>
//
//  Wiring:
//    <part pin> -> <board pin>
//
//  Libraries needed: <names, or "none">
//
//  Try this next:
//   * <an idea to make it cooler>
// =====================================================================
#include <RoverKit.h>   // delete this line for desk projects

Rover rover;            // delete this line for desk projects

void setup() {
  Serial.begin(115200);
  rover.begin();
  Serial.println("Project NN ready!");
}

void loop() {
  // Your code here.
}
