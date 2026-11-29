# 01 · Safety rules

Robots are fun. Burnt boards and battery fires are not. Follow these every time.

## 🔋 Batteries (18650 cells and the excavator pack)

- Charge only in the **charger**, on a hard surface such as tile or a table.
  Never on a bed or sofa, and never overnight.
- Match **+** to **+**. A cell put in backwards can get very hot.
- **Switch the battery holder OFF** as soon as you stop playing. Our 18650
  cells have no protection circuit, and running them completely flat ruins them.
- If a cell is dented, has a torn wrapper, is swollen or gets hot, stop.
  Tell a grown-up.
- Never touch both ends of a battery with metal: no wires, coins or tools.

## ⚡ Wiring

- **Power OFF while you change wires.** Unplug the USB and switch the battery off.
- **All grounds (GND) must be connected together**: the board, every L298N and
  both batteries. Missing ground is the number 1 reason robots act crazy.
- The **RFID module needs 3.3 V**, not 5 V.
- The **HC-05's RXD pin needs a voltage divider** (see project 13).
- Never connect the L298N's **5V** pin to the board's **5V** pin.

## 🚜 Moving robot

- The first time you test the motors, put the rover **on a box** so the tracks
  spin in the air.
- Keep fingers out of the tracks and the claw while it moves.
- Play on the floor, not on a table it can drive off.

➡️ Next: **[Level 1: desk projects](03-level-1-desk.md)**
