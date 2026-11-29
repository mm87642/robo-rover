// =====================================================================
//  Project 01 - Hello, LED Matrix!
//  Goal: prove your computer can talk to the board.
//  Parts: just the UNO R4 WiFi board + USB-C cable. No wiring!
//
//  Try this next:
//   * Change the message to your own name.
//   * Change textScrollSpeed (smaller number = faster).
// =====================================================================
#include "ArduinoGraphics.h"      // must come BEFORE Arduino_LED_Matrix.h
#include "Arduino_LED_Matrix.h"

ArduinoLEDMatrix matrix;

const char MESSAGE[] = "   Hello Rover!   ";   // <-- put your name here

void setup() {
  Serial.begin(115200);
  matrix.begin();
  Serial.println("Board is alive! Look at the LED matrix.");
}

void loop() {
  matrix.beginDraw();
  matrix.stroke(0xFFFFFFFF);
  matrix.textScrollSpeed(60);
  matrix.textFont(Font_5x7);
  matrix.beginText(0, 1, 0xFFFFFF);
  matrix.println(MESSAGE);
  matrix.endText(SCROLL_LEFT);
  matrix.endDraw();
}
