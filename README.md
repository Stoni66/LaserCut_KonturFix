# LaserCut KonturFix V3.8.0

**From artwork to cutting contours, integrated nesting and NC.** A Windows application for preparing laser-cutting and engraving designs.

**[Download V3.8.0 for Windows](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/download/v3.8.0/LaserCut_KonturFix_v3_8_0_multilingual_Setup.exe)** · **[Watch the new video](https://youtu.be/frJAzvalcjk)** · [Release notes](https://github.com/Stoni66/LaserCut_KonturFix-Releases/releases/tag/v3.8.0)

[![LaserCut KonturFix V3.8.0 – integrated nesting](assets/v3.8.0/promo.png)](https://youtu.be/frJAzvalcjk)

## New: arrange your parts, then create NC

Bring multiple DXF designs onto one rectangular sheet. Set quantities, spacing and rotation rules. Larger designs are placed first; smaller parts fill the remaining space. Move and rotate copies, check the arrangement and export DXF or send the complete sheet directly to NC generation.

The transfer preserves the original sheet size, without adding another stock allowance. Outer contours are red; holes are green.

## The complete workflow

1. Load artwork or prepare a prompt for a cutting or engraving motif.
2. Create the mask, choose dimensions and connect islands with bridges.
3. Smooth paths with Bézier curves and an adjustable contour tolerance.
4. Check the result and export SVG or DXF.
5. Nest designs on a sheet with part and edge clearance checks.
6. Select the work origin and postprocessor options, preview the sequence and save NC output.

The current NC postprocessor targets **DMG LASERTEC / Siemens**. DXF rotation, five work origins, lead-in/lead-out settings, short rapid moves and a compensated-centerline preview are included.

## Five languages

English, German, French, Spanish and Italian are available in the installer, application interface and offline help. The application opens at the main menu in the language selected during installation, even if a different language was previously saved. Later changes in Help & Settings are retained until the next installation.

[Deutsch](README_de.md) · [English](README_en.md) · [Product website](https://stoni66.github.io/LaserCut_KonturFix/)

## Free one-year license

Anyone can request a free one-year license to try every feature without restrictions and receive the latest version.

**[Request a license: oswald@steinernet.at](mailto:oswald@steinernet.at)**

## Installation and current limits

Windows 10/11, 64-bit. Python is bundled. Download the `.exe` release asset; GitHub's automatic “Source code” archives are not installers. Checksums and installation notes are supplied with the release. The installer is unsigned.

Nesting and NC sessions are not saved in `.lkfproj` files in this version; save DXF and NC output separately. The geometric XY preview is not a complete machine simulation. Check machine-specific parameters and the generated NC program before production.

This repository contains public product information and help. It does not distribute the application's source code or private license tools.

Developed by **Oswald Steiner**.
