# Pfotenfort

[**Spielen**](https://godmodeai2025.github.io/pfotenfort/)

Am Strand streiten sechs Katzen und sechs Hunde um das Fort. Du spielst eine Katze aus der Ichperspektive, der Browser übernimmt die anderen elf. Treffer lassen die Tiere kurz auf dem Sand sitzen. Sie schütteln die Farbe ab und spielen weiter. Das erste Team mit 30 Punkten gewinnt.

## Start und Steuerung

„Zum Turm“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Beim Öffnen lädt der Browser Three.js 0.180.0 von jsDelivr. Modelle, Texturen und Ton entstehen im Browser.

- Mit WASD laufen und mit der Leertaste springen. Seitliche Holzrampen führen auf die Türme.
- Zum Zielen und Schießen die Maustaste halten und ziehen. Q und E drehen den Blick, I und K blicken nach oben und unten. J schießt. Ein gelber Ring zeigt die Zielhilfe.
- Auf dem Handy links steuern, rechts zum Zielen und Schießen ziehen oder die Tasten für Sprung und Farbe nutzen.
- Mit P oder Escape pausieren oder weiterspielen. Der Lautsprecher schaltet den Ton um.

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
npm install --no-save --package-lock=false playwright
node test.cjs /tmp/pfotenfort-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Das Bild erhält seine schwarzen Konturen über die Tiefenunterschiede benachbarter Pixel. Die Beleuchtung hat drei Stufen.

Lokales Spiel mit Computerfiguren. Diese wählen Ziele nach Entfernung und weichen nicht jeder Kiste aus. Die Zielhilfe berücksichtigt die Bewegung eines nahen Hundes, Deckung kann den Ball trotzdem abfangen.
