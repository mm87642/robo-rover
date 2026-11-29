// =====================================================================
//  Project 12 - Arm test (keyboard control)
//  Goal: move each arm motor a little bit at a time from the computer.
//
//  Open Serial Monitor (115200), type a letter, press Enter:
//     q / a  = base  left / right
//     w / s  = boom  up / down
//     e / d  = claw  close / open
//     x      = STOP everything
//  You can type several letters at once, e.g.  wwwe
//
//  If a motor goes the opposite way to the label, un-comment the
//  setReversed(true) line for it below.
//
//  The arm motors have no position sensor, so we move them in small
//  "pulses" of time. PULSE_MS = how long each pulse is.
// =====================================================================
#include <RoverKit.h>

Rover rover;
const unsigned long PULSE_MS = 250;

void setup() {
  Serial.begin(115200);
  rover.begin();
  // rover.arm.base.setReversed(true);
  // rover.arm.boom.setReversed(true);
  // rover.arm.grip.setReversed(true);
  Serial.println("Arm test ready: q/a base, w/s boom, e/d claw, x stop");
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  switch (c) {
    case 'q': rover.arm.base.pulse(+1, PULSE_MS); Serial.println("base left");  break;
    case 'a': rover.arm.base.pulse(-1, PULSE_MS); Serial.println("base right"); break;
    case 'w': rover.arm.boom.pulse(+1, PULSE_MS); Serial.println("boom up");    break;
    case 's': rover.arm.boom.pulse(-1, PULSE_MS); Serial.println("boom down");  break;
    case 'e': rover.arm.grip.pulse(+1, PULSE_MS); Serial.println("claw close"); break;
    case 'd': rover.arm.grip.pulse(-1, PULSE_MS); Serial.println("claw open");  break;
    case 'x': rover.stopEverything();             Serial.println("STOP");       break;
    default: break;   // ignore Enter / spaces
  }
}
