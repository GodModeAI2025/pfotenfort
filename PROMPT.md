# Projektauftrag für Pfotenfort

## Spielidee und Umsetzung

9. Cats against dogs

Build me a 3D browser game where cats fight dogs with toy blasters on a pirate beach.
What I do: I am a cat. I run, jump and shoot balls of paint. I see my own paws. Six cats against six dogs, the computer plays everyone else.
The look: drawn like a comic. Thick black lines around everything, two or three steps of light and no soft shading, loud colours, big paper stars on every hit.
The moment: I jump from a wooden tower, hit a dog in the air, and he sits down covered in purple paint.
The world: a wooden fort in the sand, palm trees, red flags with a bone, blue flags with a paw, a lighthouse.
The animals: real cats and dogs that walk on two legs, with ears and tails that move, scarves and caps.
The goal: first team with 30 hits. Nobody dies. Whoever is hit shakes off the paint and starts again.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Ihr steuert zwei Katzen im selben Team. Die übrigen vier Katzen und sechs Hunde werden vom Spiel gesteuert. Wer zuerst 30 Farbtreffer erzielt, gewinnt.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

[Recast und Detour über Recast Navigation JS](https://github.com/isaac-mason/recast-navigation-js) berechnen in `karte.cjs` beim Bauen die Wege um Kisten. Spielwelt und Wegberechnung verwenden `src/kisten.json`. Für das Teamspiel genügen rund 31 KB Richtungsdaten. Im Sololauf bleibt die ursprüngliche Gegnerbewegung erhalten. Die erste Probe mit geänderter Wegwahl kippte von 30 zu 21 auf 29 zu 30.

- Die Seite im Schatten war kaum vom Licht getrennt. Stärkere Sonnenstufen und kühles Himmelslicht lassen die Formen hervortreten.
- Hinter den Palmen endete das Wasser an einem schwarzen Strich. Flache Schaumstreifen und heller Dunst brechen die Kante.
- Die Kisten hatten kahle Fronten. Holznägel und Fugen lockern die Flächen auf.
- Der violette Farbfleck saß fast nur auf dem Gesicht. Auch die Mütze und der Schal tragen jetzt Spritzer.
- Der Farbbehälter füllte ein Viertel des Bilds und verdeckte eine Pfote. Der Blaster liegt weiter vorn und zeigt zur Mitte.

**Sichtung 1**

- Der Stern verdeckte das getroffene Tier. Er erscheint seitlich vom Treffer.
- Eine Pfote versteckte sich hinter der Mündung. Die Arme halten den Griff nun versetzt.
- Der Sand sah wie Konfetti aus. Längliche Verwehungen durchbrechen das Punktmuster.

**Sichtung 2**

- Der Tank war noch zu wuchtig. Er ist flacher und hat eine schmalere Rückseite.
- Der Treffer bestand aus einem einzigen Fleck. Kleine Tropfen fliegen vom Aufprall weg.
- Nach Rundenende sah man oft nur den Strand. Die Kamera zeigt nun eine Figur aus dem siegreichen Team.

**Sichtung 3**

- Kisten konnten den Sieger verdecken. Die Siegerehrung hat einen freien Platz auf dem Sand.
- Finger und Handgelenke liefen ineinander. Helle Zehenspitzen und farbige Bänder trennen sie.
- Am Rand wurden Treffersterne abgeschnitten. Ihre Mittelpunkte bleiben jetzt innerhalb des Bilds.

## Erneute Abnahme

Die Probe geht vom Sprung über den Farbtreffer bis zum Spielstand 30 zu 21. Beim Treffer müssen Schütze und Ziel zugleich in der Luft sein. Nach dem Neustart werden auch die Maus und die Bewegung getestet. Beim Sprung vom Holzturm trifft die Katze einen ebenfalls springenden Hund mit violetter Farbe. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Im Einzelspiel treffen die Computerfiguren ihre Wahl nach Entfernung. Im Teamspiel nutzen sie für Umwege um Kisten zusätzlich die vorberechneten Richtungen aus Recast. Die Zielhilfe berücksichtigt die Bewegung eines nahen Hundes, Deckung kann den Ball trotzdem abfangen.

## Grafik und Steuerung · 26. Dezember 2026

Verteidige als Katze das Strandfort. Spring vom Turm und triff die Gegner mit Farbe. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

WASD – Laufen · J / Klick – Farbe schießen · Maus ziehen – Zielen und schießen · Q / E – Links und rechts drehen · I / K – Höher und tiefer zielen · Leertaste – Springen

Links laufen. Rechts ziehen zum Zielen und Schießen. Mit „Sprung“ vom Turm abheben.

### Was sich im Spiel gezeigt hat

Ein kurzer Mausklick kann vollständig zwischen zwei Bildern liegen. Er bleibt bis zum nächsten Spielschritt gespeichert und löst genau einen Farbschuss aus.

Kühleres Himmelslicht trennt die Figuren vom warmen Sand. Der engere Blickwinkel macht beim Sprung mehr vom Ziel erkennbar.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Einmal kurz klicken und den Einzelschuss zählen. Beim Turmsprung lenken, gleichzeitig nach unten zielen und beim Loslassen das Dauerfeuer beenden.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 5 von 12, Spielschritt 69 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Pfotenfort vor der Änderung](bilder/steuerung-vorher.jpg) | ![Pfotenfort nach der Änderung](bilder/steuerung-nachher.jpg) |
