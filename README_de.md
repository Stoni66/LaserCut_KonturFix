# LaserCut KonturFix V3.8.0

**Vom Bild über Schnittkonturen und Nesting bis zur NC-Ausgabe.**

**[Windows-Installer herunterladen](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v3.8.0/LaserCut_KonturFix_v3_8_0_multilingual_Setup.exe)** · **[Neues Video ansehen](https://youtu.be/frJAzvalcjk)** · [Versionshinweise](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/tag/v3.8.0)

[![LaserCut KonturFix V3.8.0 – integriertes Nesting](assets/v3.8.0/promo.png)](https://youtu.be/frJAzvalcjk)

## Neu: Teile auf der Materialplatte anordnen

Mehrere DXF-Motive oder das vorbereitete Schnittmotiv übernehmen, Stückzahlen und Drehregeln festlegen und mit definierten Teile- und Randabständen anordnen. Die größten Motive werden zuerst platziert; kleinere füllen verbleibende Bereiche. Einzelne Kopien lassen sich verschieben und drehen. Überschneidungen, Abstände und Plattenränder werden geprüft.

Die geprüfte Anordnung kann als DXF gespeichert oder mit der vollständigen Materialplatte an die NC-Erzeugung übergeben werden. Dabei wird kein zusätzliches Aufmaß addiert. Außenkonturen bleiben rot, Löcher grün.

## Durchgängiger Ablauf

Bild laden oder Motivprompt erstellen → Maske und Abmessungen → Stege → Bézier-Glättung mit einstellbarer Abweichung → SVG/DXF prüfen und speichern → Nesting → NC-Vorschau und Ausgabe.

Die NC-Erzeugung für **DMG LASERTEC / Siemens** bietet DXF-Drehung, fünf Werkstücknullpunkte, kurze Eilwege, An- und Abfahrbewegungen, Postprozessoroptionen und die Vorschau der korrigierten Mittelpunktsbahn. G1/G2/G3 werden gelb, G0 rot dargestellt. Speicherort wählen, NC speichern und anschließend im Editor öffnen.

## Fünf Sprachen und kostenlose Jahreslizenz

Installer, Oberfläche und Offline-Hilfe unterstützen Deutsch, Englisch, Französisch, Spanisch und Italienisch. Nach der Installation startet das Programm im Hauptmenü in der gewählten Installationssprache, auch wenn vorher eine andere Sprache gespeichert war. Spätere Änderungen unter Hilfe & Einstellungen bleiben bis zur nächsten Installation erhalten.

Jeder kann eine **kostenlose Jahreslizenz** anfordern, alle Funktionen ein Jahr lang uneingeschränkt testen und erhält die neueste Version.

**[Kontakt: oswald@steinernet.at](mailto:oswald@steinernet.at)**

## Installation und Grenzen dieser Version

Windows 10/11, 64 Bit. Python ist enthalten. Den `.exe`-Installer aus dem Release verwenden; die automatisch angebotenen „Source code“-Archive sind keine Installationspakete. Prüfsummen und Installationshinweise liegen beim Release. Der Installer ist nicht digital signiert.

Nesting und NC werden noch nicht in `.lkfproj`-Dateien gespeichert; DXF und NC separat sichern. Die NC-Vorschau ist eine geometrische XY-Darstellung und keine vollständige Maschinensimulation. Einstellungen und NC-Programm vor der Fertigung an der Zielmaschine prüfen.

Das öffentliche Repository enthält Produktinformationen und Hilfe, keinen Anwendungsquellcode oder private Lizenzwerkzeuge.

Entwickelt von **Oswald Steiner**.
