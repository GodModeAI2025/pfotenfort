# Pfotenfort

[**Spielen**](https://godmodeai2025.github.io/pfotenfort/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Am Strand streiten sechs Katzen und sechs Hunde um das Fort. Du spielst eine Katze aus der Ichperspektive, der Browser übernimmt die anderen elf. Treffer lassen die Tiere kurz auf dem Sand sitzen. Sie schütteln die Farbe ab und spielen weiter. Das erste Team mit 30 Punkten gewinnt.

## Start und Steuerung

„Zum Turm“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- Mit WASD laufen und mit der Leertaste springen. Seitliche Holzrampen führen auf die Türme.
- Zum Zielen und Schießen die Maustaste halten und ziehen. Q und E drehen den Blick, I und K blicken nach oben und unten. J schießt. Ein gelber Ring zeigt die Zielhilfe.
- Auf dem Handy links steuern, rechts zum Zielen und Schießen ziehen oder die Tasten für Sprung und Farbe nutzen.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Ihr steuert zwei Katzen im selben Team. Die übrigen vier Katzen und sechs Hunde werden vom Spiel gesteuert. Wer zuerst 30 Farbtreffer erzielt, gewinnt.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung berechnet den gemeinsamen Spielstand. Die zweite Seite übermittelt ihre Eingaben. Das Spiel prüft Form, Werte und Rundenkennung der empfangenen Nachrichten. Die Reaktionszeit auf dem zweiten Gerät hängt von der Verbindung ab.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Bildvergleich

Beim Sprung vom Holzturm trifft die Katze einen ebenfalls springenden Hund mit violetter Farbe. Beide Aufnahmen zeigen denselben Spielschritt 45 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Die Seite im Schatten war kaum vom Licht getrennt. Stärkere Sonnenstufen und kühles Himmelslicht lassen die Formen hervortreten.
2. Hinter den Palmen endete das Wasser an einem schwarzen Strich. Flache Schaumstreifen und heller Dunst brechen die Kante.
3. Die Kisten hatten kahle Fronten. Holznägel und Fugen lockern die Flächen auf.
4. Der violette Farbfleck saß fast nur auf dem Gesicht. Auch die Mütze und der Schal tragen jetzt Spritzer.
5. Der Farbbehälter füllte ein Viertel des Bilds und verdeckte eine Pfote. Der Blaster liegt weiter vorn und zeigt zur Mitte.

### Drei weitere Durchgänge

**Runde 1**

- Der Stern verdeckte das getroffene Tier. Er erscheint seitlich vom Treffer.
- Eine Pfote versteckte sich hinter der Mündung. Die Arme halten den Griff nun versetzt.
- Der Sand sah wie Konfetti aus. Längliche Verwehungen durchbrechen das Punktmuster.

**Runde 2**

- Der Tank war noch zu wuchtig. Er ist flacher und hat eine schmalere Rückseite.
- Der Treffer bestand aus einem einzigen Fleck. Kleine Tropfen fliegen vom Aufprall weg.
- Nach Rundenende sah man oft nur den Strand. Die Kamera zeigt nun eine Figur aus dem siegreichen Team.

**Runde 3**

- Kisten konnten den Sieger verdecken. Die Siegerehrung hat einen freien Platz auf dem Sand.
- Finger und Handgelenke liefen ineinander. Helle Zehenspitzen und farbige Bänder trennen sie.
- Am Rand wurden Treffersterne abgeschnitten. Ihre Mittelpunkte bleiben jetzt innerhalb des Bilds.

## Prüfung und Grenzen

Die Probe geht vom Sprung über den Farbtreffer bis zum Spielstand 30 zu 21. Beim Treffer müssen Schütze und Ziel zugleich in der Luft sein. Nach dem Neustart werden auch die Maus und die Bewegung getestet. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs pfotenfort-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Das Bild erhält seine schwarzen Konturen über die Tiefenunterschiede benachbarter Pixel. Die Beleuchtung hat drei Stufen.

Im Einzelspiel treffen die Computerfiguren ihre Wahl nach Entfernung. Im Teamspiel nutzen sie für Umwege um Kisten zusätzlich die vorberechneten Richtungen aus Recast. Die Zielhilfe berücksichtigt die Bewegung eines nahen Hundes, Deckung kann den Ball trotzdem abfangen.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
