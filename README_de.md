# LaserCut KonturFix V4.2.0

[![LaserCut KonturFix · Von der Bézierkurve zum Laserschnitt](assets/v4.2.0/overview.webp)](https://stoni66.github.io/LaserCut_KonturFix/?lang=de)

**[Für Windows herunterladen](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v4.2.0/LaserCut_KonturFix_v4_2_0_multilingual_Setup.exe)** · [Interaktive Website](https://stoni66.github.io/LaserCut_KonturFix/?lang=de) · [Versionshinweise](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/tag/v4.2.0) · [English](README_en.md)

Bereite Schnittmotive und Gravuren unter Windows 10 oder 11 (64 Bit) vor. **Ab dem ersten Start kannst du alle Funktionen ein Jahr lang kostenlos nutzen.** Bei Updates bleiben der ursprüngliche Testbeginn und vorhandene Lizenzen erhalten.

## Neu in 4.2.0

- **Restplatten weiterverwenden.** Speichere die Platte nach dem Zuschnitt. Beim nächsten Auftrag bleiben ausgeschnittene Bereiche gesperrt. Du kannst Platten archivieren, löschen oder aus NestCheck importieren.
- **Bildgenerator auswählen.** Erstelle einen Prompt für Schnittmotive oder Gravuren, abgestimmt auf ChatGPT oder Nano Banana in Gemini. Kopiere ihn in den gewählten Dienst.
- **Enge Ausschnitte früher sehen.** Die Vorschau zeigt angepasste weiße Ausschnitte schon während der Glättung. Vor dem Export prüft KonturFix die Ausschnitte und Stege erneut.
- **Sieben Sprachen nutzen.** Installer, Oberfläche und Hilfe unterstützen Deutsch, Englisch, Französisch, Spanisch, Italienisch sowie Portugiesisch für Portugal und Brasilien. Die Software startet in der Sprache, die du bei der Installation auswählst.

## Kostenloser Nesting-Workshop (Englisch)

Platziere 24 Teile in zwei Aufträgen auf einer Platte mit 600 × 400 mm. Probiere den interaktiven Plattenvergleich aus oder verwende die Originaldateien aus dem Video.

**[Zum Workshop](https://stoni66.github.io/LaserCut_KonturFix/workshop/)** · [Übungspaket (ZIP)](https://stoni66.github.io/LaserCut_KonturFix/workshop/KonturFix_Nesting_Practice.zip) · [Video (60 s)](https://www.youtube.com/watch?v=Dm-VsnTpPfc)

## Schritt für Schritt

| Schritt | Anleitung | Video auf Englisch |
| --- | --- | --- |
| 01 | [Motiv erstellen](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html#prompts) | [Bild und Projekt](https://youtu.be/XHFVivO_wS8) |
| 02 | [Maße und Schnittkonturen festlegen](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html#mask) | [Maske und Größe](https://youtu.be/wGCmmLDjUNg) |
| 03 | [Inseln verbinden](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html#bridges) | [Manuelle Stege](https://youtu.be/YOsyw83eMIQ) |
| 04 | [Pfade glätten und Knoten bearbeiten](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html#smoothing) | [Bézierkurven](https://youtu.be/2R4F84A_l4s) |
| 05 | [Ergebnis prüfen und SVG oder DXF speichern](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html#export) | [Prüfen und Exportieren](https://youtu.be/G4spM2kAWYo) |
| 06 | [Teile auf der Platte anordnen](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html#nesting-draft) | [Nesting](https://youtu.be/IFQF9i-CUbY) |

Die NC-Übergabe an **DMG LASERTEC mit Siemens-Steuerung** übernimmt das komplette Plattenmaß und nur die neuen Schnittbahnen. Die XY-Vorschau zeigt den geometrischen Ablauf. Prüfe vor dem Schnitt die tatsächliche Platte, den Nullpunkt, die Einstellungen und das NC-Programm. Projekte mit Restplatten benötigen mindestens V4.2.0.

## Installation und Hilfe

1. Schließe laufende KonturFix-Fenster. Lade den [mehrsprachigen Installer](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v4.2.0/LaserCut_KonturFix_v4_2_0_multilingual_Setup.exe) herunter und vergleiche die SHA-256-Prüfsumme mit der [veröffentlichten Prüfsumme](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v4.2.0/SHA256SUMS.txt). Oswald Steiner hat den Installer mit einem selbst ausgestellten Zertifikat signiert. Windows kann eine Herausgeberwarnung anzeigen.
2. Starte das Setup und wähle deine Sprache. Python ist enthalten.
3. Nutze die [Online-Hilfe](https://stoni66.github.io/LaserCut_KonturFix/help/de/index.html) oder die Hilfe im Programm. Für die [separate Offline-Hilfe](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v4.2.0/LaserCut_KonturFix_v4_2_0_Help_7_Languages.zip) entpackst du das komplette ZIP-Archiv und öffnest `index.html`.

Für eine Lizenz nach dem Testjahr oder für Rückmeldungen kannst du [Oswald Steiner kontaktieren](mailto:oswald@steinernet.at).

[YouTube-Kanal](https://www.youtube.com/@kermitfrog4678) · [Alle Versionen](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases) · [Prüfsummen](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v4.2.0/SHA256SUMS.txt)

Dieses Repository enthält die Website und die öffentliche Hilfe. Der Quellcode der Anwendung bleibt privat.
