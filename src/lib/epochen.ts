import poitiers from "@/assets/kirchen/poitiers.jpg.asset.json";
import toulouse from "@/assets/kirchen/toulouse.jpg.asset.json";
import chartres from "@/assets/kirchen/chartres.jpg.asset.json";
import freiburg from "@/assets/kirchen/freiburg.jpg.asset.json";
import torgau from "@/assets/kirchen/torgau.jpg.asset.json";
import orleans from "@/assets/kirchen/orleans.jpg.asset.json";
import stgallen from "@/assets/kirchen/st-gallen.jpg.asset.json";
import prag from "@/assets/kirchen/prag.jpg.asset.json";
import madeleine from "@/assets/kirchen/madeleine.jpg.asset.json";
import mariahilf from "@/assets/kirchen/mariahilf.jpg.asset.json";
import wotruba from "@/assets/kirchen/wotruba.jpg.asset.json";
import neviges from "@/assets/kirchen/neviges.jpg.asset.json";

export type Schulfolie = { id: string; name: string; titel: string; punkte: string[]; bilder: { titel: string; src: string; breite: number; hoehe: number; quelle: string; urheber: string; lizenz: string }[] };

export const folien: Schulfolie[] = [
  {
    "id": "titel",
    "name": "Titel",
    "titel": "Kirchenbau im Wandel der Zeit",
    "punkte": [],
    "bilder": []
  },
  {
    "id": "romanik",
    "name": "Romanik",
    "titel": "Romanik (ca. 1000–1200 n. Chr.)",
    "punkte": [
      "Zeitraum: ca. 1000–1200 in Europa; stabile Politik und Wirtschaft.",
      "Vorbild: Römische, karolingische und ottonische Baukunst.",
      "Merkmale: Massive Mauern, Rundbögen, kräftige Türme und Westwerk.",
      "Raum: Anfangs flache Decken, später Tonnen- und Kreuzgratgewölbe.",
      "Schmuck: Würfelkapitelle, Zwerggalerien, Skulpturen und Glasmalerei.",
      "Beispiele: Notre Dame la Grande in Poitiers; Saint-Sernin in Toulouse."
],
    "bilder": [{"titel": "Notre Dame la Grande in Poitiers", "src": new URL(poitiers.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 768, "quelle": "https://commons.wikimedia.org/wiki/File:Poitiers_-_%C3%89glise_Notre-Dame_la_Grande_-_04.jpg", "urheber": "Benjamin Smith", "lizenz": "CC BY-SA 4.0"},
      {"titel": "Saint-Sernin in Toulouse", "src": new URL(toulouse.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 536, "quelle": "https://commons.wikimedia.org/wiki/File:Basilique_Saint-Sernin_de_Toulouse_-_exposition_ouest-1-.jpg", "urheber": "Didier Descouens", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "gotik",
    "name": "Gotik",
    "titel": "Gotik (ab ca. 1140)",
    "punkte": [
      "Entstehung: Um 1140 in Frankreich; Verbreitung in ganz Europa.",
      "Bauweise: Spitzbögen, Kreuzrippengewölbe und Strebepfeiler.",
      "Wirkung: Hohe, helle Räume mit großen Glasfenstern.",
      "Merkmale: Schlanke Pfeiler, hohe Türme und häufig Hallenkirchen.",
      "Hintergrund: Wachsende, wohlhabende Städte bauen größere Kirchen.",
      "Bauzeit: Manche Kirchen erst im 19. Jahrhundert vollendet, etwa der Kölner Dom.",
      "Beispiele: Kathedrale von Chartres; Freiburger Münster."
],
    "bilder": [{"titel": "Kathedrale von Chartres", "src": new URL(chartres.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 733, "quelle": "https://commons.wikimedia.org/wiki/File:Notre_Dame_de_Chartres.jpg", "urheber": "Olvr", "lizenz": "CC BY-SA 3.0"},
      {"titel": "Freiburger Münster", "src": new URL(freiburg.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1280, "quelle": "https://commons.wikimedia.org/wiki/File:Freiburger_M%C3%BCnster_-_FaB.jpg", "urheber": "AskerovMi", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "renaissance",
    "name": "Nachgotik & Renaissance",
    "titel": "Nachgotik & Renaissance (15.–16. Jh.)",
    "punkte": [
      "Zeitraum: 15.–16. Jahrhundert; Humanismus und Reformation.",
      "Gestaltung: Gotische Formen werden schlichter; weniger Ziertürmchen und Ziergiebel.",
      "Raum: Hallen- und Saalkirchen; einheitliche Räume.",
      "Antike: Klassische Säulen und Kapitelle.",
      "Evangelische Kirchen: Predigt im Mittelpunkt; gute Sicht und Hörbarkeit der Kanzel.",
      "Beispiele: Torgauer Schlosskirche (1544 von Luther eingeweiht); Kathedrale von Orléans (ab 1601)."
],
    "bilder": [{"titel": "Torgauer Schlosskirche", "src": new URL(torgau.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 659, "quelle": "https://commons.wikimedia.org/wiki/File:Torgau_Schlosskirche_03.jpg", "urheber": "Photo: Andreas Praefcke", "lizenz": "CC BY 4.0"},
      {"titel": "Kathedrale von Orléans", "src": new URL(orleans.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1392, "quelle": "https://commons.wikimedia.org/wiki/File:Orl%C3%A9ans_Cathedral%2C_West_view_20170609_1.jpg", "urheber": "DXR", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "barock",
    "name": "Barock & Rokoko",
    "titel": "Barock & Rokoko (ab ca. 1575)",
    "punkte": [
      "Entstehung: Ab ca. 1575 in Italien; Verbreitung in Europa und Kolonien.",
      "Hintergrund: Konzil von Trient (1545–1563) und katholische Gegenreformation.",
      "Wirkung: Prachtvolle Kirchen zeigen Macht; Architektur und Kunst bilden eine Einheit.",
      "Schmuck: Stuck, Figuren und aufwendige Deckenfresken.",
      "Rokoko: Ab ca. 1720; verspielte Pflanzenmotive, oft kleinere Saalkirchen.",
      "Evangelische Kirchen: Querkirchen und Kanzelaltar; Nähe zu Predigt und Altar.",
      "Beispiele: Stiftskirche St. Gallen; St.-Nikolaus-Kirche in Prag."
],
    "bilder": [{"titel": "Stiftskirche St. Gallen", "src": new URL(stgallen.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 640, "quelle": "https://commons.wikimedia.org/wiki/File:StGallen_asv2022-10_F%C3%BCrstabtei_img1.jpg", "urheber": "A.Savin", "lizenz": "FAL"},
      {"titel": "St.-Nikolaus-Kirche in Prag", "src": new URL(prag.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1280, "quelle": "https://commons.wikimedia.org/wiki/File:Praag%2C_Tsjechi%C3%AB_Aug_17%2C_2019_05-12-38_PM.jpeg", "urheber": "Bobby-John de Bot", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "klassizismus",
    "name": "Klassizismus & Historismus",
    "titel": "Klassizismus & Historismus (Ende 18. / 19. Jh.)",
    "punkte": [
      "Umbruch: Französische Revolution (1789), Aufklärung und Säkularisation; Kirche verliert Einfluss.",
      "Klassizismus: Antike als Vorbild; klare Formen, Säulenvorhallen und Kolonnaden.",
      "Stadtbild: Kirchen als Blickfang an großen Straßenachsen.",
      "Historismus: Alte Stile neu aufgegriffen: Neuromanik, Neugotik und Neurenaissance.",
      "Verbreitung: Europäische Baustile durch Kolonialismus und Mission weltweit.",
      "Beispiele: La Madeleine, Paris (1842); neugotische Mariahilfkirche, München (1839)."
],
    "bilder": [{"titel": "La Madeleine in Paris", "src": new URL(madeleine.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 640, "quelle": "https://commons.wikimedia.org/wiki/File:Eglise_de_la_Madeleine_2024.jpg", "urheber": "Callaway Kosine – de Suzannet", "lizenz": "CC BY 3.0"},
      {"titel": "Mariahilfkirche in München", "src": new URL(mariahilf.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1280, "quelle": "https://commons.wikimedia.org/wiki/File:Mariahilfkirche_Muenchen-02.JPG", "urheber": "AHert", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "moderne",
    "name": "Moderne",
    "titel": "Moderne (ab Anfang 20. Jh. / Nachkriegsmoderne)",
    "punkte": [
      "Zeitraum: Ab Anfang des 20. Jahrhunderts; Hochphase nach dem Zweiten Weltkrieg.",
      "Gesellschaft: Religionsfreiheit, weniger Kirchenbindung und kulturelle Vielfalt.",
      "Kirche: Neue Gottesdienstformen; Zweites Vatikanisches Konzil.",
      "Technik: Moderne Baustatik und neue Materialien ermöglichen freie Raumformen.",
      "Merkmale: Sichtbeton, wenig Schmuck und ungewöhnliche Grundrisse.",
      "Beispiele: Wotrubakirche, Wien (1976); Wallfahrtsdom Neviges von Gottfried Böhm (1968)."
],
    "bilder": [{"titel": "Wotrubakirche Wien", "src": new URL(wotruba.url, "https://epochen22.lovable.app").href, "breite": 1280, "hoehe": 853, "quelle": "https://commons.wikimedia.org/wiki/File:Wien_-_Wotrubakirche_%285%29.JPG", "urheber": "C.Stadler/Bwag", "lizenz": "CC BY-SA 4.0"},
      {"titel": "Nevigeser Wallfahrtsdom", "src": new URL(neviges.url, "https://epochen22.lovable.app").href, "breite": 1280, "hoehe": 871, "quelle": "https://commons.wikimedia.org/wiki/File:Gottfried_b%C3%B6hm%2C_pilgrimage_church%2C_neviges_1963-1972_-_02.jpg", "urheber": "seier+seier", "lizenz": "CC BY 2.0"}]
  }
];
