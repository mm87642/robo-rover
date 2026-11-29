# 04 · Level 2: build the rover

First build the excavator kit exactly as its manual says and **play with it on
its own remote**. Then we turn it into a smart robot.

Keep **[the wiring map](02-wiring.md)** open the whole time.

---

## 10 · Explore the excavator

**Goal:** find out which wire moves which motor. No code in this step.

1. Take a photo of how the excavator's control box is wired. **Keep the box**,
   so you can always put it back.
2. Label every motor wire pair with tape: `LEFT TRACK`, `RIGHT TRACK`,
   `BASE`, `BOOM`, `CLAW` (and `STICK` if it has one more).
3. With a grown-up: touch each motor's two wires **briefly** to the
   excavator battery. Note which way it moves. Then swap the wires and see it
   move the other way.

> 🧠 A DC motor changes direction when you swap its two wires. An **L298N**
> does that swap electronically, so the Arduino can choose the direction.

If your arm has a **4th motor** (stick), leave it disconnected for now. The
pins are full. See "Pins are full!" in the [wiring map](02-wiring.md).

## 11 · Track test
Wire L298N #1 and the two track motors. **Rover on a box!**
**Done when:** forward really goes forward, and left really goes left.

## 12 · Arm test
Wire L298N #2 (base + boom) and #3 (claw). Drive the arm from the keyboard.
Find out how many 250 ms "pulses" it takes to lift the boom all the way.
**Done when:** you can pick up a matchbox using only the keyboard.

## 13 · Bluetooth drive (Android phones)
Don't skip the **voltage divider** on the HC-05's RXD pin (two 1k resistors make 2k).
**Done when:** you can drive around a chair and back.

## 14 · WiFi drive (any phone)
The rover creates its own WiFi called **RoboRover**. Open `192.168.4.1`.
**Done when:** you drive, lift and grab from the phone's browser.
Bonus: change the button colours in the page code.

## 15 · Line follower
Make a black-tape track. Run **sensor test mode** first and tune the blue knobs.
**Done when:** it completes one full lap without help.

## 16 · Obstacle avoider
Mount the ultrasonic sensor at the front.
**Done when:** it roams the room for 2 minutes without bumping anything.

## 17 · Camera eye
See **[the camera guide](../projects/level-2-rover/17-camera-eye/README.md)**.
**Done when:** you can drive using only the video on your phone, without looking at the rover.

---

🏆 **Level 2 boss challenge: "Rescue mission".** Put a matchbox "survivor"
somewhere in another room. Using **only the camera view and WiFi control**,
drive there, pick it up and bring it back.

➡️ Next: **[Add your own project](05-add-a-project.md)**
