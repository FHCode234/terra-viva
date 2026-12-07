# Terra Viva 4.0 — Kognition & Artenvielfalt

Eine interaktive, performante Echtzeit-Simulation eines sich selbst entwickelnden digitalen Ökosystems (Artificial Life / Evolution) auf HTML5-Canvas mit Vite und TypeScript.

**Live-Demo (GitHub Pages):** https://fhcode234.github.io/terra-viva/

## Features

- **56 Evolutions-Meilensteine über 5 Epochen:** Entwicklung von einfachen Ur-Zellen bis zu hochkomplexen Tieren über 6 ökologische Kladen (*Einzeller*, *Fische*, *Amphibien*, *Insekten*, *Landtiere* und *Flugtiere*).
- **Vererbbare Gene & Spezialisierung:** Tempo, Größe, Sicht, Effizienz, Komplexität, Intelligenz, Neugier, Reflexe, Stimme, Tarnung, Endothermie (Warmblut), Panzerung, Exoskelett, Kälte- und Trockenheitsanpassung, Brutpflege und Balzschmuck.
- **5-stufige Kognitions- & Verhaltens-KI (`brain.ts`):**
  - Räumliches Gedächtnis für ergiebige Futterstellen, Wasserstellen und Gefahrenorte
  - Sicheres Oasen-Routing unter Meidung riskanter Wasserstellen und unpassierbarer Meerengen
  - Soziale Warnrufe mit akustischen Wellen und Wissensweitergabe an Artgenossen
  - Taktische Haken/Täuschungsmanöver auf der Flucht und koordinierte Rudel-Flankenangriffe
- **Dynamische Biosphäre & 11 Biome:** Tiefsee, Flachwasser, See, Küste, Sumpf, Tal, Grasland, Wald, Savanne, Wüste und Gebirge mit Jahreszeiten, Wetter-/Klimaereignissen, Pflanzen-/Baumwachstum, Dünger-Kreislauf, Nestern und Eiern.
- **Unverwechselbare Artenvielfalt & Werkzeuge:** Zweiton-Artpaletten, 8 Körpermuster, Kamm-/Schwanzformen, Embleme, optional einblendbare Kartenlabels (`Art-Namen` / Taste `L`), interaktiver Evolutions-Stammbaum, Natur-Chronik mit Befehlen (`regen`, `dünger`, `baum`, `wasser`) und Live-Kreatur-Inspektor.

## Steuerung

- **Klick auf Kreatur oder Art-Eintrag:** Kreatur verfolgen & Inspektor öffnen
- **Klick / Ziehen auf Karte:** Nahrung direkt ins Ökosystem streuen
- **`Space`:** Pause / Fortsetzen
- **`V`:** Sichtfelder ein-/ausblenden
- **`L`:** Arten-Namen auf der Karte ein-/ausblenden

## Lokale Entwicklung & Build

```bash
npm install
npm run dev
npm run build
```
