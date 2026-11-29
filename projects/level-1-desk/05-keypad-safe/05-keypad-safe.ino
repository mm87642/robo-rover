// =====================================================================
//  Project 05 - Keypad safe
//  Goal: type a secret PIN to "unlock" a servo latch. Wrong PIN = angry
//        buzzer. Build a cardboard box around it and you have a real safe!
//
//  Wiring:
//    4x4 keypad ribbon (8 wires, left to right with keys facing you):
//      row1..row4 -> D9 D8 D7 D6     col1..col4 -> D5 D4 D3 D2
//    Servo (SG90): brown -> GND   red -> 5V   orange -> A0
//    Active buzzer: + -> A1        - -> GND
//
//  Libraries needed: "Keypad" by Mark Stanley, "Servo".
//
//  Keys:  digits = type PIN    # = enter    * = clear / lock again
// =====================================================================
#include <Keypad.h>
#include <Servo.h>

const char SECRET_PIN[] = "1234";     // <-- change me!

const byte ROWS = 4, COLS = 4;
char keys[ROWS][COLS] = {
  {'1', '2', '3', 'A'},
  {'4', '5', '6', 'B'},
  {'7', '8', '9', 'C'},
  {'*', '0', '#', 'D'}
};
byte rowPins[ROWS] = {9, 8, 7, 6};
byte colPins[COLS] = {5, 4, 3, 2};
Keypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);

const int SERVO_PIN = A0;
const int BUZZER_PIN = A1;
const int LOCKED_ANGLE = 0;
const int OPEN_ANGLE = 90;

Servo latch;
String typed = "";

void beep(int times, int ms) {
  for (int i = 0; i < times; i++) {
    digitalWrite(BUZZER_PIN, HIGH);
    delay(ms);
    digitalWrite(BUZZER_PIN, LOW);
    delay(ms);
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(BUZZER_PIN, OUTPUT);
  latch.attach(SERVO_PIN);
  latch.write(LOCKED_ANGLE);
  Serial.println("Safe is LOCKED. Type the PIN and press #");
}

void loop() {
  char key = keypad.getKey();
  if (!key) return;

  if (key == '*') {
    typed = "";
    latch.write(LOCKED_ANGLE);
    Serial.println("Locked.");
    beep(1, 50);
  } else if (key == '#') {
    if (typed == SECRET_PIN) {
      Serial.println("Correct! Opening...");
      latch.write(OPEN_ANGLE);
      beep(2, 80);
    } else {
      Serial.println("WRONG PIN!");
      beep(1, 800);
    }
    typed = "";
  } else {
    typed += key;
    Serial.print("*");
    beep(1, 20);
  }
}
