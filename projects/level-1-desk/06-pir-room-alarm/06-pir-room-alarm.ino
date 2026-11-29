// =====================================================================
//  Project 06 - Room intruder alarm
//  Goal: the PIR sensor "feels" body heat moving. When someone walks in,
//        sound the alarm and show it on the LED matrix.
//
//  Wiring:
//    HC-SR501 PIR:   VCC -> 5V   OUT -> D2   GND -> GND
//    Active buzzer:  + -> D8     - -> GND
//
//  Tip: the PIR needs ~30-60 seconds to "warm up" after power on.
//  The two orange knobs on it set sensitivity and how long it stays on.
//
//  Try this next: only alarm if the RFID card was NOT shown first
//  (combine with project 04!).
// =====================================================================
#include "Arduino_LED_Matrix.h"

const int PIR_PIN = 2;
const int BUZZER_PIN = 8;

ArduinoLEDMatrix matrix;

// A big "!" drawn on the 12 x 8 LED matrix (1 = LED on)
uint8_t alertFrame[8][12] = {
  {0,0,0,0,0,1,1,0,0,0,0,0},
  {0,0,0,0,0,1,1,0,0,0,0,0},
  {0,0,0,0,0,1,1,0,0,0,0,0},
  {0,0,0,0,0,1,1,0,0,0,0,0},
  {0,0,0,0,0,1,1,0,0,0,0,0},
  {0,0,0,0,0,0,0,0,0,0,0,0},
  {0,0,0,0,0,1,1,0,0,0,0,0},
  {0,0,0,0,0,1,1,0,0,0,0,0}
};
uint8_t emptyFrame[8][12] = {{0}};

void setup() {
  Serial.begin(115200);
  pinMode(PIR_PIN, INPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  matrix.begin();
  Serial.println("Warming up the PIR sensor (30 s)...");
  delay(30000);
  Serial.println("Alarm ARMED.");
}

void loop() {
  if (digitalRead(PIR_PIN) == HIGH) {
    Serial.println("INTRUDER!");
    for (int i = 0; i < 5; i++) {
      matrix.renderBitmap(alertFrame, 8, 12);
      digitalWrite(BUZZER_PIN, HIGH);
      delay(150);
      matrix.renderBitmap(emptyFrame, 8, 12);
      digitalWrite(BUZZER_PIN, LOW);
      delay(150);
    }
  }
  delay(50);
}
