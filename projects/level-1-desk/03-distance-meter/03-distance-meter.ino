// =====================================================================
//  Project 03 - Distance meter (the rover's "eyes")
//  Goal: measure distance with sound and show it on the OLED.
//
//  Wiring:
//    HC-SR04:  VCC -> 5V   GND -> GND   Trig -> D2   Echo -> D3
//    OLED:     same as project 02
//
//  How it works: the sensor shouts a tiny "ping" you cannot hear and
//  times how long the echo takes to come back. Sound travels about
//  1 cm every 29 microseconds, and it has to go there AND back.
//
//  Try this next: make the buzzer beep faster as things get closer
//  (buzzer + -> D8, buzzer - -> GND, then use tone(8, 1000, 50)).
// =====================================================================
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

const int TRIG = 2;
const int ECHO = 3;

Adafruit_SSD1306 display(128, 64, &Wire, -1);

long readCm() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long echo = pulseIn(ECHO, HIGH, 25000UL);  // give up after 25 ms
  if (echo == 0) return -1;                           // nothing in range
  return echo / 58;
}

void setup() {
  Serial.begin(115200);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
}

void loop() {
  long cm = readCm();
  Serial.print("Distance: ");
  Serial.print(cm);
  Serial.println(" cm");

  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);
  display.setTextSize(1);
  display.setCursor(0, 0);
  display.println("Distance");
  display.setTextSize(3);
  display.setCursor(0, 20);
  if (cm < 0) display.println("---");
  else { display.print(cm); display.println("cm"); }

  // A bar that gets longer as things get closer
  int bar = (cm < 0) ? 0 : map(constrain(cm, 0, 100), 100, 0, 0, 128);
  display.fillRect(0, 56, bar, 8, SSD1306_WHITE);
  display.display();
  delay(100);
}
