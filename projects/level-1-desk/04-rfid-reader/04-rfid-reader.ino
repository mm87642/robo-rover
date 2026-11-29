// =====================================================================
//  Project 04 - RFID card reader
//  Goal: read the secret ID number of the white card and blue key-tag.
//        Write the numbers down - project 05 and the rover "ignition
//        key" use them!
//
//  Wiring (RC522 -> board):
//    3.3V -> 3.3V   (NOT 5V! The RC522 is a 3.3 V module.)
//    RST  -> D9     GND -> GND
//    MISO -> D12    MOSI -> D11    SCK -> D13    SDA(SS) -> D10
//    IRQ  -> (not connected)
//
//  Library needed: "MFRC522" by GithubCommunity.
// =====================================================================
#include <SPI.h>
#include <MFRC522.h>

const int SS_PIN = 10;
const int RST_PIN = 9;

MFRC522 rfid(SS_PIN, RST_PIN);

void setup() {
  Serial.begin(115200);
  while (!Serial && millis() < 3000) {}
  SPI.begin();
  rfid.PCD_Init();
  Serial.println("Hold a card or key-tag near the reader...");
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;

  Serial.print("Card ID: ");
  for (byte i = 0; i < rfid.uid.size; i++) {
    if (rfid.uid.uidByte[i] < 0x10) Serial.print("0");
    Serial.print(rfid.uid.uidByte[i], HEX);
    Serial.print(i < rfid.uid.size - 1 ? " " : "");
  }
  Serial.println();

  rfid.PICC_HaltA();   // stop reading this card until it is removed
  delay(500);
}
