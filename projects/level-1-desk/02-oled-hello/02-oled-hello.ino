// =====================================================================
//  Project 02 - OLED screen
//  Goal: draw text on the little 0.96" screen. This becomes the rover's
//        dashboard later.
//
//  Wiring (OLED -> board):
//    GND -> GND     VCC -> 5V     SCL -> SCL     SDA -> SDA
//  (SCL / SDA are the two pins next to AREF, top-left of the board.)
//
//  Libraries needed: "Adafruit SSD1306" and "Adafruit GFX Library".
// =====================================================================
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

void setup() {
  Serial.begin(115200);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println("OLED not found! Check the 4 wires (SDA/SCL swapped?).");
    while (true) {}
  }
}

void loop() {
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);

  display.setTextSize(2);
  display.setCursor(0, 0);
  display.println("ROVER");

  display.setTextSize(1);
  display.setCursor(0, 24);
  display.println("Seconds awake:");
  display.setTextSize(2);
  display.setCursor(0, 40);
  display.println(millis() / 1000);

  display.display();
  delay(200);
}
