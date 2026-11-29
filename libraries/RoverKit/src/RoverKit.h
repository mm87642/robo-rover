// =====================================================================
//  RoverKit.h  -  the ONE place where our rover's wiring lives.
//
//  Every rover project does:   #include <RoverKit.h>
//                              Rover rover;
//  and then uses rover.tracks, rover.arm, rover.distanceCm() ...
//
//  If you ever re-wire something, change the pin number HERE and every
//  project picks it up automatically. Keep docs/02-wiring.md in sync!
// =====================================================================
#pragma once
#include <Arduino.h>

namespace RoverPins {
  // HC-05 Bluetooth  -> Serial1  (D0 = RX, D1 = TX). Nothing to set here.

  // Scanner servo (project 23). It takes over D0, so unplug the HC-05 first.
  const uint8_t SCAN_SERVO = 0;

  // HC-SR04 ultrasonic "eyes"
  const uint8_t US_TRIG = 2;
  const uint8_t US_ECHO = 3;

  // L298N #1  -> the two tracks
  const uint8_t LEFT_IN1  = 4;
  const uint8_t LEFT_EN   = 5;   // PWM = speed
  const uint8_t RIGHT_EN  = 6;   // PWM = speed
  const uint8_t LEFT_IN2  = 7;
  const uint8_t RIGHT_IN3 = 8;
  const uint8_t RIGHT_IN4 = 9;

  // L298N #2 and #3 -> the arm (ENA/ENB jumpers left ON = full power)
  const uint8_t BASE_A = 10;     // turns the whole arm left/right
  const uint8_t BASE_B = 11;
  const uint8_t BOOM_A = 12;     // lifts the arm up/down
  const uint8_t BOOM_B = 13;
  const uint8_t GRIP_A = A0;     // opens/closes the claw
  const uint8_t GRIP_B = A1;

  // TCRT5000 IR line sensors (use the D0 / digital pin of the module)
  const uint8_t IR_LEFT  = A2;
  const uint8_t IR_RIGHT = A3;

  // OLED display uses the SDA / SCL pins (shared with A4 / A5).
}

// What an IR sensor reads when it is over the BLACK line.
// Most TCRT5000 boards give HIGH on black. If yours is the opposite,
// change this to LOW (project 15 shows you how to check).
const int IR_ON_LINE = HIGH;

// ---------------------------------------------------------------------
// DcMotor: one motor on one L298N channel.
//   run(200)  = forwards at speed 200     (speed goes from -255 to 255)
//   run(-200) = backwards
//   stop()
// If a motor goes the wrong way, call setReversed(true) instead of
// swapping wires.
// ---------------------------------------------------------------------
class DcMotor {
 public:
  DcMotor(uint8_t pinA, uint8_t pinB, int enablePin = -1)
      : _a(pinA), _b(pinB), _en(enablePin) {}

  void begin() {
    pinMode(_a, OUTPUT);
    pinMode(_b, OUTPUT);
    if (_en >= 0) pinMode(_en, OUTPUT);
    stop();
  }

  void setReversed(bool reversed) { _reversed = reversed; }

  void run(int speed) {
    if (_reversed) speed = -speed;
    speed = constrain(speed, -255, 255);
    digitalWrite(_a, speed > 0 ? HIGH : LOW);
    digitalWrite(_b, speed < 0 ? HIGH : LOW);
    if (_en >= 0) analogWrite(_en, abs(speed));
  }

  void stop() {
    digitalWrite(_a, LOW);
    digitalWrite(_b, LOW);
    if (_en >= 0) analogWrite(_en, 0);
  }

  // Run for a short time, then stop. Handy for the arm: pulse(+1, 300)
  void pulse(int direction, unsigned long ms) {
    run(direction > 0 ? 255 : -255);
    delay(ms);
    stop();
  }

 private:
  uint8_t _a, _b;
  int _en;
  bool _reversed = false;
};

// ---------------------------------------------------------------------
// Tracks: both tracks together.
// ---------------------------------------------------------------------
class Tracks {
 public:
  DcMotor left{RoverPins::LEFT_IN1, RoverPins::LEFT_IN2, RoverPins::LEFT_EN};
  DcMotor right{RoverPins::RIGHT_IN3, RoverPins::RIGHT_IN4, RoverPins::RIGHT_EN};

  void begin() { left.begin(); right.begin(); }

  void drive(int leftSpeed, int rightSpeed) {
    left.run(leftSpeed);
    right.run(rightSpeed);
  }
  void forward(int speed = 180)   { drive(speed, speed); }
  void backward(int speed = 180)  { drive(-speed, -speed); }
  void spinLeft(int speed = 180)  { drive(-speed, speed); }
  void spinRight(int speed = 180) { drive(speed, -speed); }
  void stop()                     { left.stop(); right.stop(); }
};

// ---------------------------------------------------------------------
// Arm: the excavator arm motors (no speed control, just direction).
// ---------------------------------------------------------------------
class Arm {
 public:
  DcMotor base{RoverPins::BASE_A, RoverPins::BASE_B};
  DcMotor boom{RoverPins::BOOM_A, RoverPins::BOOM_B};
  DcMotor grip{RoverPins::GRIP_A, RoverPins::GRIP_B};

  void begin() { base.begin(); boom.begin(); grip.begin(); }
  void stopAll() { base.stop(); boom.stop(); grip.stop(); }
};

// ---------------------------------------------------------------------
// Rover: everything in one object.
// ---------------------------------------------------------------------
class Rover {
 public:
  Tracks tracks;
  Arm arm;

  void begin() {
    tracks.begin();
    arm.begin();
    pinMode(RoverPins::US_TRIG, OUTPUT);
    pinMode(RoverPins::US_ECHO, INPUT);
    pinMode(RoverPins::IR_LEFT, INPUT);
    pinMode(RoverPins::IR_RIGHT, INPUT);
  }

  void stopEverything() { tracks.stop(); arm.stopAll(); }

  // Distance to the nearest object in cm. 999 = nothing seen.
  long distanceCm() {
    digitalWrite(RoverPins::US_TRIG, LOW);
    delayMicroseconds(2);
    digitalWrite(RoverPins::US_TRIG, HIGH);
    delayMicroseconds(10);
    digitalWrite(RoverPins::US_TRIG, LOW);
    unsigned long echo = pulseIn(RoverPins::US_ECHO, HIGH, 25000UL);
    if (echo == 0) return 999;
    return echo / 58;   // sound: ~58 microseconds per cm, there and back
  }

  bool leftOnLine()  { return digitalRead(RoverPins::IR_LEFT) == IR_ON_LINE; }
  bool rightOnLine() { return digitalRead(RoverPins::IR_RIGHT) == IR_ON_LINE; }
};
