// =====================================================================
//  Project 20 - Mission Control firmware
//  Goal: the rover joins your HOME WiFi and obeys the Mission Control
//        app running on the laptop (the app lives in the "app" folder).
//
//  This one sketch is used by projects 20, 21, 22, 23 and E1.
//
//  Before uploading:
//    1. In the Arduino IDE click the "..." at the right of the tabs,
//       choose "New Tab" and name it   wifi_secrets.h
//    2. Put these two lines in it (with your real WiFi name + password):
//          #define WIFI_NAME "MyHomeWiFi"
//          #define WIFI_PASS "my-wifi-password"
//       That file is never shared: git ignores it.
//
//  After uploading, open the Serial Monitor (115200). It prints the
//  rover's address, like  http://192.168.1.42  - type that into the
//  app's Settings.
//
//  Wiring: tracks + arm as before (projects 11 and 12).
//  Project 23 adds the scanner servo:  orange -> D0, red -> 5V, brown -> GND
//  (unplug the HC-05 Bluetooth module first - it used D0).
// =====================================================================
#include <WiFiS3.h>
#include <Servo.h>
#include <RoverKit.h>

// Project E1: change this 0 to 1 when the VL53L0X laser sensor is fitted.
// (Also install the "VL53L0X" library by Pololu.)
#define USE_LASER 0

#if USE_LASER
#include <Wire.h>
#include <VL53L0X.h>
VL53L0X laser;
#endif

#if __has_include("wifi_secrets.h")
#include "wifi_secrets.h"
#else
#define WIFI_NAME "YOUR_WIFI_NAME"
#define WIFI_PASS "YOUR_WIFI_PASSWORD"
#endif

const unsigned long FAILSAFE_MS = 600;   // stop if the app goes quiet this long
const int SCAN_FROM = 20;                // the sweep starts at this angle...
const int SCAN_TO = 160;                 // ...and ends at this one (90 = straight ahead)
const int SCAN_STEP = 10;                // degrees between two measurements

Rover rover;
WiFiServer server(80);
Servo scanner;
int speed = 200;
unsigned long lastCommand = 0;

// Distance straight ahead of the sensor, in cm. 999 = nothing seen.
long lookCm() {
#if USE_LASER
  int mm = laser.readRangeSingleMillimeters();
  if (laser.timeoutOccurred() || mm > 2000) return 999;
  return mm / 10;
#else
  return rover.distanceCm();
#endif
}

void handle(char c) {
  switch (c) {
    case 'F': rover.tracks.forward(speed);   break;
    case 'B': rover.tracks.backward(speed);  break;
    case 'L': rover.tracks.spinLeft(speed);  break;
    case 'R': rover.tracks.spinRight(speed); break;
    case 'U': rover.arm.boom.run(255);  break;
    case 'D': rover.arm.boom.run(-255); break;
    case 'Q': rover.arm.base.run(255);  break;
    case 'E': rover.arm.base.run(-255); break;
    case 'C': rover.arm.grip.run(255);  break;
    case 'O': rover.arm.grip.run(-255); break;
    default:  rover.stopEverything();   break;   // 'S' and anything else
  }
}

// Every answer starts with this "envelope" so the app's browser accepts it.
void sendHeader(WiFiClient& client, const char* type) {
  client.print("HTTP/1.1 200 OK\r\nContent-Type: ");
  client.print(type);
  client.print("\r\nAccess-Control-Allow-Origin: *\r\nConnection: close\r\n\r\n");
}

void reply(WiFiClient& client, const char* type, const String& body) {
  sendHeader(client, type);
  client.print(body);
}

// Sweep the sensor across the room and send text like
//   {"points":[[20,143],[30,151], ... ]}     each pair = [angle, cm]
// LOW MEMORY TRICK: each measurement is sent the moment it is taken.
// We never build the whole answer in memory first.
void sendScan(WiFiClient& client) {
  rover.stopEverything();
  sendHeader(client, "application/json");
  client.print("{\"points\":[");
  for (int angle = SCAN_FROM; angle <= SCAN_TO; angle += SCAN_STEP) {
    scanner.write(angle);
    delay(USE_LASER ? 60 : 120);          // let the servo arrive
    client.print("[");
    client.print(angle);
    client.print(",");
    client.print(lookCm());
    client.print(angle + SCAN_STEP <= SCAN_TO ? "]," : "]");
  }
  client.print("]}");
  scanner.write(90);                       // look straight ahead again
}

void setup() {
  Serial.begin(115200);
  rover.begin();
  scanner.attach(RoverPins::SCAN_SERVO);
  scanner.write(90);

#if USE_LASER
  Wire.begin();
  laser.setTimeout(200);
  if (!laser.init()) Serial.println("Laser sensor not found! Check SDA / SCL.");
#endif

  if (WiFi.status() == WL_NO_MODULE) {
    Serial.println("WiFi chip not found!");
    while (true) {}
  }
  Serial.print("Joining WiFi ");
  Serial.println(WIFI_NAME);
  while (WiFi.begin(WIFI_NAME, WIFI_PASS) != WL_CONNECTED) {
    Serial.println("...still trying. Is the name and password right?");
    delay(3000);
  }
  while (WiFi.localIP() == IPAddress(0, 0, 0, 0)) delay(200);
  server.begin();
  Serial.print("Rover is online! Its address is http://");
  Serial.println(WiFi.localIP());
}

void loop() {
  WiFiClient client = server.available();
  if (client) {
    client.setTimeout(300);
    String request = client.readStringUntil('\n');   // e.g. "GET /c?x=F&s=200 HTTP/1.1"
    while (client.available()) client.read();         // ignore the rest

    int at = request.indexOf("/c?x=");
    if (at >= 0) {
      int s = request.indexOf("&s=");
      if (s >= 0) speed = constrain(request.substring(s + 3).toInt(), 80, 255);
      handle(request.charAt(at + 5));
      lastCommand = millis();
      reply(client, "text/plain", "ok");
    } else if (request.indexOf("/scan") >= 0) {
      sendScan(client);
    } else if (request.indexOf("/ping") >= 0) {
      reply(client, "application/json", "{\"cm\":" + String(lookCm()) + "}");
    } else {
      reply(client, "text/plain", "Rover is online. Open Mission Control on the laptop.");
    }
    client.stop();
  }

  if (millis() - lastCommand > FAILSAFE_MS) rover.stopEverything();
}
