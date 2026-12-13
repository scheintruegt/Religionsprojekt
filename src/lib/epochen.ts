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
      "Zeitraum & Kontext: 1000–1200 n. Chr. in Europa; Blütezeit durch politische und wirtschaftliche Stabilität.",
      "Einordnung: Name: Bezug zur römischen Baukunst, west-/mitteleuropäische Weiterentwicklung (karolingisch & ottonisch).",
      "Wirkung & Merkmale: Sehr voluminös und massiv; Rundbögen, vergrößertes kompaktes Westwerk, runde/oktogonale Türme, Würfelkapitelle, Zwerggalerie.",
      "Decken & Raum: Frühromanik mit flachen Kassettendecken, später Kreuzgratgewölbe (auch Tonnengewölbe mit Gurtbögen); größere Raumweite, Basilika mit Chorumgang, Kapellenkranz und erweiterter Stützenweite.",
      "Ausstattung: Formenreichere Skulpturen und Glasmalerei mit epischeren Motiven.",
      "Beispiele: Abteikirche Saint-Savin (Westfrankreich, Tonnengewölbe mit Gurtbögen), Abteikirche Bursfelde (ab 1093, flache Decken), Saint-Sernin in Toulouse (um 1100, Rundbögen & Kreuzgratgewölbe), Basilika San Isidoro in León (bemalte Krypta), Notre Dame la Grande in Poitiers (1150), Sant’Ambrogio in Mailand (Atrium/Westportal um 1090), Kathedrale von Ely (südwestl. Querschiff um 1100)."
    ],
    "bilder": [{"titel": "Notre Dame la Grande in Poitiers", "src": new URL(poitiers.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 768, "quelle": "https://commons.wikimedia.org/wiki/File:Poitiers_-_%C3%89glise_Notre-Dame_la_Grande_-_04.jpg", "urheber": "Benjamin Smith", "lizenz": "CC BY-SA 4.0"},
      {"titel": "Saint-Sernin in Toulouse", "src": new URL(toulouse.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 536, "quelle": "https://commons.wikimedia.org/wiki/File:Basilique_Saint-Sernin_de_Toulouse_-_exposition_ouest-1-.jpg", "urheber": "Didier Descouens", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "gotik",
    "name": "Gotik",
    "titel": "Gotik (ab ca. 1140)",
    "punkte": [
      "Entstehung & Verbreitung: Um 1140 in der Île-de-France, Verbreitung in Europa (am längsten in Großbritannien); Abgrenzung zur Kompaktheit der Romanik; viel Symbolik und Allegorie.",
      "Statik & Licht: Spitzbögen, Kreuzrippengewölbe, Strebepfeiler -> keine massiven Tragemauern -> riesige Fensterflächen, heller/freundlicher Innenraum, höhere Kirchenschiffe.",
      "Bauelemente: Schlanke Pfeiler/Säulen (teils Bündel von Diensten), hohe heraustretende Kirchtürme; Vierungstürme in Frankreich oft & in Deutschland fast vollständig weggelassen, in England/Spanien verfeinert (teils Turmeinstürze durch Statik-Ehrgeiz); oft Hallenkirchen (gleich hohe Gewölbe, v. a. Deutschland, Niederlande, Spanien).",
      "Gesellschaft & Städte: Hochmittelalterlicher Landesausbau, Bevölkerungswachstum, Stadtgründungen & Wohlstand -> mehr/größere Pfarr-, Kloster- und Kathedralkirchen.",
      "Baugeschichte: Notre-Dame de Paris & Reims (Königszeremonien); bedeutende deutsche Stadtpfarrkirchen: Marienkirchen Lübeck & Rostock, Ulmer Münster (Freiburger Münster erst spät Kathedrale); oft romanische Bauteile oder jahrhundertelang unvollendet (Ulmer Münster: obere Turmgeschosse; Kölner Dom & Prager Veitsdom: ca. zur Hälfte erst im 19. Jh. nach alten Plänen vollendet).",
      "Beispiele: Notre-Dame de Reims (Portale mit Wimpergen, Rosette), Dom zu Mailand (drittgrößte Kirche, größter Marmorbau), Kathedrale von Chartres (Kreuzbasilika, Kreuzrippengewölbe), Freiburger Münster (Maßwerkturm, Strebepfeiler), Kathedrale von Burgos (Vierungsturm), San Francesco d’Assisi Palermo (sizilianische Basilika), St. Lamberti Münster (Hallenkirche), Kathedrale von Salisbury (engl. Frühgotik), York Minster, Wool Church Lavenham/Suffolk (engl. Spätgotik)."
    ],
    "bilder": [{"titel": "Kathedrale von Chartres", "src": new URL(chartres.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 733, "quelle": "https://commons.wikimedia.org/wiki/File:Notre_Dame_de_Chartres.jpg", "urheber": "Olvr", "lizenz": "CC BY-SA 3.0"},
      {"titel": "Freiburger Münster", "src": new URL(freiburg.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1280, "quelle": "https://commons.wikimedia.org/wiki/File:Freiburger_M%C3%BCnster_-_FaB.jpg", "urheber": "AskerovMi", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "renaissance",
    "name": "Nachgotik & Renaissance",
    "titel": "Nachgotik & Renaissance (15.–16. Jh.)",
    "punkte": [
      "Hintergrund: 15./16. Jh.: Humanismus & Reformation → Wandel im Kirchenbau.",
      "Gestaltung: Weiterhin gotische Formensprache, aber gestalterisch abgegrenzt; Hallen- und Saalkirchen statt Basilika; Verzicht auf Fiale und Wimperg -> vereinfachte, einheitlichere Räume im Sinne der Renaissance.",
      "Klassische Elemente: Säulen und Kapitelle.",
      "Protestantischer Kirchenbau: Wortverkündigung im Mittelpunkt -> Sonderformen von Hallenkirchen (oft nur innen erkennbar): längs ausgerichtete Predigtkirchen und Querkirchen (Fokus auf Blick- und Hörrichtung zur Kanzel als rein evangelische Sakralbauform).",
      "Beispiele: Tübinger Schlosskirche (1535, Predigtkirche), Torgauer Schlosskirche (1544 von Martin Luther eingeweiht, Querkirche), Stuttgarter Schlosskirche (1562, Nachfolgebau), Kathedrale von Orléans (Baubeginn 1601)."
    ],
    "bilder": [{"titel": "Torgauer Schlosskirche", "src": new URL(torgau.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 659, "quelle": "https://commons.wikimedia.org/wiki/File:Torgau_Schlosskirche_03.jpg", "urheber": "Photo: Andreas Praefcke", "lizenz": "CC BY 4.0"},
      {"titel": "Kathedrale von Orléans", "src": new URL(orleans.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1392, "quelle": "https://commons.wikimedia.org/wiki/File:Orl%C3%A9ans_Cathedral%2C_West_view_20170609_1.jpg", "urheber": "DXR", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "barock",
    "name": "Barock & Rokoko",
    "titel": "Barock & Rokoko (ab ca. 1575)",
    "punkte": [
      "Historischer Kontext: Konzil von Trient (1545–1563) & Gegenreformation (ab ca. 1540 Zurückdrängen des Protestantismus); Entwicklung aus Manierismus ab 1575 in Italien, Verbreitung in Europa und Kolonien.",
      "Architektur & Wirkung: Hochphase der Bauaktivität; repräsentative Darstellung von Macht und neuen Dogmen; übersteigerte Renaissance-Formen, überwallender Dekor, Gesimse, Stuckfiguren mit Übergang in perspektivische Deckenfresken.",
      "Raumkonzept: erstmals Kirche als Gesamtkunstwerk; Zentralbau vor Langbau (oft kombiniert), dennoch Strenge gewahrt; Mulden- und Spiegelgewölbe sowie Stichkappe (Fensternischen); Steigerung um 1720 zum Rokoko (florale/mythologische Dekoration; in Süddeutschland kleinere Saalkirchen).",
      "Protestantismus im Barock: Bevorzugung von Querkirchen (Nähe zu Kanzel & Altar); neue reformierte Erfindung: Kanzelaltar.",
      "Beispiele: Stiftskirche St. Gallen, St.-Nikolaus-Kirche in Čakovec (Kroatien), St.-Nikolaus-Kirche in Prag, Santa Maria Zobenigo in Venedig."
    ],
    "bilder": [{"titel": "Stiftskirche St. Gallen", "src": new URL(stgallen.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 640, "quelle": "https://commons.wikimedia.org/wiki/File:StGallen_asv2022-10_F%C3%BCrstabtei_img1.jpg", "urheber": "A.Savin", "lizenz": "FAL"},
      {"titel": "St.-Nikolaus-Kirche in Prag", "src": new URL(prag.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1280, "quelle": "https://commons.wikimedia.org/wiki/File:Praag%2C_Tsjechi%C3%AB_Aug_17%2C_2019_05-12-38_PM.jpeg", "urheber": "Bobby-John de Bot", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "klassizismus",
    "name": "Klassizismus & Historismus",
    "titel": "Klassizismus & Historismus (Ende 18. / 19. Jh.)",
    "punkte": [
      "Umbruch: Französische Revolution (1789), Aufklärung und Säkularisationen (Anfang 19. Jh.) -> Ende des Barock, Verlust der Vorrangstellung des Kirchenbaus, Einflussverlust von Klerus/Adel.",
      "Klassizismus: Rückgriff auf klassische Antike; Verzicht auf Ostung, städtebauliche Einbindung als Blickfang großer Straßenachsen (Kuppeln/Türme); schlanke, scharf geschnittene Grundrisse; römisch-hellenistische Säulen (Portikus, Kolonnaden).",
      "Historismus: Noch stärkere Antiken-Orientierung (teils Kopien); Romantik & protestantischer Klerus → Neuromanik, Neugotik und Neurenaissance; Nationalismus → nationale Identitäts-Architektur.",
      "Kolonialer Export: Kolonialbehörden & Missionare → weltweiter Kirchenbau nach europäischen Vorbildern.",
      "Beispiele: La Madeleine in Paris (1842, klassizistisch), Mariahilfkirche in München (1839, neugotisch)."
    ],
    "bilder": [{"titel": "La Madeleine in Paris", "src": new URL(madeleine.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 640, "quelle": "https://commons.wikimedia.org/wiki/File:Eglise_de_la_Madeleine_2024.jpg", "urheber": "Callaway Kosine – de Suzannet", "lizenz": "CC BY 3.0"},
      {"titel": "Mariahilfkirche in München", "src": new URL(mariahilf.url, "https://epochen22.lovable.app").href, "breite": 960, "hoehe": 1280, "quelle": "https://commons.wikimedia.org/wiki/File:Mariahilfkirche_Muenchen-02.JPG", "urheber": "AHert", "lizenz": "CC BY-SA 4.0"}]
  },
  {
    "id": "moderne",
    "name": "Moderne",
    "titel": "Moderne (ab Anfang 20. Jh. / Nachkriegsmoderne)",
    "punkte": [
      "Wandel in Gesellschaft & Kirche: Demokratisierung, Religionsfreiheit, Entkirchlichung, säkulare/multikulturelle Gesellschaft; Liturgische Bewegung, Zweites Vatikanisches Konzil, neue Gemeindearbeit.",
      "Technik & Kunst: Fortschritte in Natur-/Ingenieurwissenschaften, Baustatik und Tragwerksplanung (19. Jh.) → neue Raumkonzepte.",
      "Kunst: Umbrüche in der bildenden Kunst → neue Raumkonzepte.",
      "Merkmale: Beginn Anfang 20. Jh., Hochphase Nachkriegsmoderne; enorme Vielfalt; oft sichtbarer Beton, kaum Ornament, schnörkellose Oberflächen; Basilika im Rückgang; stattdessen unregelmäßiger Grundrisse, freier Konfigurationen oder Ensembles mehrerer Baukörper; Nutzung fast aller modernen Baustile.",
      "Beispiele: Herz-Jesu-Kirche in München (2000), Wotrubakirche Wien (1976), Nevigeser Wallfahrtsdom von Gottfried Böhm in Velbert (1968), Maria Regina Martyrum (Berlin), Kaiser-Wilhelm-Gedächtniskirche."
    ],
    "bilder": [{"titel": "Wotrubakirche Wien", "src": new URL(wotruba.url, "https://epochen22.lovable.app").href, "breite": 1280, "hoehe": 853, "quelle": "https://commons.wikimedia.org/wiki/File:Wien_-_Wotrubakirche_%285%29.JPG", "urheber": "C.Stadler/Bwag", "lizenz": "CC BY-SA 4.0"},
      {"titel": "Nevigeser Wallfahrtsdom", "src": new URL(neviges.url, "https://epochen22.lovable.app").href, "breite": 1280, "hoehe": 871, "quelle": "https://commons.wikimedia.org/wiki/File:Gottfried_b%C3%B6hm%2C_pilgrimage_church%2C_neviges_1963-1972_-_02.jpg", "urheber": "seier+seier", "lizenz": "CC BY 2.0"}]
  }
];
