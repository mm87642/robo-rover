// =====================================================================
//  Project 14 - Drive over WiFi from ANY phone (Android or iPhone)
//
//  The rover makes its own WiFi network. No internet needed!
//    1. Upload this sketch, switch the rover on.
//    2. On the phone, join WiFi  "RoboRover"   password  "rover1234"
//    3. Open the browser and go to   http://192.168.4.1
//    4. HOLD a button to move. Let go = stop.
//
//  Safety: the phone repeats the button 5 times a second while you hold
//  it. If the rover hears nothing for 0.6 s (WiFi dropped, phone locked),
//  it stops by itself.
//
//  Try this next: change the colours / add a button in the PAGE below.
// =====================================================================
#include <WiFiS3.h>
#include <RoverKit.h>

const char AP_NAME[] = "RoboRover";
const char AP_PASS[] = "rover1234";      // at least 8 characters

const unsigned long FAILSAFE_MS = 600;

Rover rover;
WiFiServer server(80);
int speed = 200;
unsigned long lastCommand = 0;

// The web page the phone shows. Plain HTML + a tiny bit of JavaScript.
const char PAGE[] = R"rawliteral(<!doctype html><html><head>
<meta name=viewport content="width=device-width,initial-scale=1,user-scalable=no">
<title>Robo Rover</title><style>
body{font-family:sans-serif;background:#111;color:#eee;text-align:center;margin:0;padding:10px;
-webkit-user-select:none;user-select:none;touch-action:manipulation}
.g{display:grid;grid-template-columns:repeat(3,84px);gap:10px;justify-content:center;margin:12px auto}
button{height:72px;font-size:24px;border:0;border-radius:16px;background:#2a7;color:#fff}
.a button{background:#d80}.s{background:#c33!important}input{width:240px}
</style></head><body><h2>Robo Rover</h2>
<div class=g><span></span><button data-c=F>&#9650;</button><span></span>
<button data-c=L>&#9664;</button><button class=s data-c=S>&#9632;</button><button data-c=R>&#9654;</button>
<span></span><button data-c=B>&#9660;</button><span></span></div>
<p>Speed <input id=sp type=range min=80 max=255 value=200></p>
<h3>Arm</h3><div class="g a">
<button data-c=Q>&#8630;</button><button data-c=U>Up</button><button data-c=E>&#8631;</button>
<button data-c=O>Open</button><button data-c=D>Down</button><button data-c=C>Grab</button></div>
<script>
let t=null;
function send(c){fetch('/c?x='+c+'&s='+document.getElementById('sp').value).catch(()=>{});}
document.querySelectorAll('button').forEach(b=>{
 const c=b.dataset.c;
 b.addEventListener('pointerdown',e=>{e.preventDefault();clearInterval(t);send(c);t=setInterval(()=>send(c),200);});
 ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{if(t){clearInterval(t);t=null;send('S');}}));
});
</script></body></html>)rawliteral";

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

void setup() {
  Serial.begin(115200);
  rover.begin();

  if (WiFi.status() == WL_NO_MODULE) {
    Serial.println("WiFi chip not found!");
    while (true) {}
  }
  if (WiFi.beginAP(AP_NAME, AP_PASS) != WL_AP_LISTENING) {
    Serial.println("Could not start the WiFi network.");
    while (true) {}
  }
  delay(2000);
  server.begin();
  Serial.print("Join WiFi '");
  Serial.print(AP_NAME);
  Serial.print("' and open http://");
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
      client.print("HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nok");
    } else {
      client.print("HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nConnection: close\r\n\r\n");
      client.print(PAGE);
    }
    client.stop();
  }

  if (millis() - lastCommand > FAILSAFE_MS) rover.stopEverything();
}
