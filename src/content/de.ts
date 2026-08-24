/* ==========================================================================
   German content bundle — translation overlay over English (`./en.ts`).
   Only prose is translated; structural fields are inherited from the base.
   Proper nouns (company/product/technology names) and numeric facts are kept.
   ========================================================================== */

import { en } from "./en";
import type { RawContent } from "./bundle";
import {
  mergeProjects,
  mergeTimeline,
  type ProjectTranslation,
  type TimelineTranslation,
} from "./overlay";

/* --------------------------------------------------------------- projects */

const projects: Record<string, ProjectTranslation> = {
  "room-of-horror": {
    title: "Room of Horror",
    summary:
      "Ein VR-„Gruselkabinett“, in dem Pflege-Auszubildende in einem virtuellen Krankenzimmer nach Pflegefehlern suchen, während eine Lehrkraft jede Sitzung live aus dem Browser konfiguriert und überwacht.",
    overview:
      "Room of Horror verwandelt eine klassische Prüfung zur Pflegesicherheit in eine immersive VR-Übung: Auszubildende durchsuchen ein bewusst fehlerhaft eingerichtetes Krankenzimmer nach Gefahren, bewertet durch eine gewichtete, kritikalitätsgesteuerte Auswertungslogik. Es ist ein fünfteiliges System — ein Unity-VR/Desktop-Client, ein Backend aus TypeScript, Express und PostgreSQL mit Echtzeit-WebSockets sowie ein React-Dashboard für die Lehrkraft — rund um den Gedanken, dass „kein Patient Standard ist“: Sechs unterschiedliche Patientenprofile verändern, was jeweils als Fehler zählt.",
    role: "Lead-Entwickler (7-köpfiges Studierendenteam)",
    problem:
      "Pflege-Auszubildende lernen das Erkennen von Sicherheitsrisiken traditionell über schriftliche Prüfungen oder riskante Praxis am echten Patienten. Es fehlt ein sicherer, wiederholbarer und messbarer Weg, die Fähigkeit „die Gefahr auf einen Blick erkennen“ zu trainieren — besonders bei Patienten unterschiedlichen Alters, Körperbaus, unterschiedlicher Sprache und Herkunft.",
    context:
      "Ein Softwaretechnik-Projektmodul an der HWR Berlin, Sommersemester 2026, entwickelt mit dem Bundeswehrkrankenhaus Berlin als Anwendungspartner und aufbauend auf einer früheren Version 1.0. Ich verantwortete rund drei Viertel der Commits in einem siebenköpfigen Team.",
    process: [
      {
        heading: "Diversität als vollwertige Daten",
        body: [
          "Die prägende Entscheidung war, Patientenvielfalt als Daten und nicht als Kosmetik zu behandeln. Sechs Patientenprofile tragen jeweils eigene Stammdaten, einen eigenen Avatar und patientenspezifische Fehlerszenarien — so lehrt dasselbe physische Zimmer je nach Person im Bett andere Lektionen.",
          "Eine Patientenakte in der VR — ein mehrseitiges Klemmbrett — enthält Dokumentationsfehler und Entscheidungsdialoge, etwa das Hinzuziehen eines Dolmetschers oder das Auflösen eines Allergiekonflikts, sodass die Gefahren nicht nur physische Requisiten sind.",
        ],
        list: [
          "Sechs Patientenprofile, jeweils mit eigenen Fehlerszenarien",
          "32 katalogisierte Fehler, nach Schweregrad bewertet (1–5)",
          "Barrierefreiheit: Simulationsmodi für Farbfehlsichtigkeit und Teleport-Fortbewegung",
        ],
      },
      {
        heading: "Eine Live-Schleife für die Lehrkraft",
        body: [
          "Ein Spielcode verbindet eine Browser-Sitzung mit einer Headset-Sitzung. Über eine Web-Konsole wählt die Lehrkraft einen Patienten, legt Fehler fest und setzt ein Fehlerbudget; eine WebSocket-Schicht überträgt gefundene Fehler und Fehltritte in Echtzeit zurück. Nach der Runde fasst ein Dashboard das Ergebnis zusammen, schlüsselt es nach Kategorie auf und erzeugt eine Rückmeldung für die Trainer.",
        ],
      },
    ],
    decisions: [
      {
        title: "Gewichtete, kritikalitätsgesteuerte Bewertung",
        detail:
          "Statt einer bloßen Punktesumme bewertet eine eigene Auswertungspipeline jeden Fehler nach Schweregrad und wendet ein hartes „Kritisch“-Tor an — wird ein kritischer Befund übersehen, fällt eine ansonsten bestandene Runde durch. Bewertung und Rückmeldungserzeugung sind getrennte Stufen.",
      },
      {
        title: "Eine Interaktionsschicht, zwei Eingabemodi",
        detail:
          "Dasselbe Spiel läuft in VR und in einem einfachen Desktop-Modus (Maus + Tastatur), wobei die Fehler-Interaktionslogik von der Eingabeart entkoppelt ist. Das machte das Projekt ohne Headset testbar und vorführbar.",
      },
    ],
    implementation: [
      {
        heading: "Architektur",
        body: [
          "Ein Monorepo trennt den Unity-Client, die Node/Express/TypeScript-API, das React-Dashboard, die 3D-Modellquellen und eine Jekyll-Doku-Site. Das Backend ist domänenpartitioniert (Datenbank, Endpunkte, Auswertung, Schemas, WebSocket, E-Mail), die Konfiguration wird beim Start per Zod validiert und Geheimnisse werden in Umgebungsdateien gehalten.",
          "Datenfluss: Lehrkraft (React) ↔ REST + Socket.IO ↔ Express/PostgreSQL ↔ Unity-Client, wobei ein Raumkonfigurator auf der Unity-Seite das physische Zimmer je nach gewähltem Patienten und Fehlern neu aufbaut.",
        ],
      },
    ],
    outcomes: [
      "Alle acht Ziele der unterzeichneten Zielvereinbarung erreicht (MUSS 2/2, SOLL 2/2, KANN 4/4).",
      "6 Patientenprofile und 32 nach Schweregrad und Kritikalität gewichtete Fehler ausgeliefert, mit Live-Überwachung durch die Lehrkraft und generierter Rückmeldung nach jeder Runde.",
      "Übergabe in Richtung eines realen Praxistests mit Pflege-Auszubildenden am Partnerkrankenhaus.",
    ],
    lessons: [
      "Eine einzige Interaktionsschicht für VR und Maus-und-Tastatur zu entwerfen, hielt das Projekt ohne Headset testbar und vorführbar.",
      "Diversität als vollwertige Daten zu modellieren — statt als kosmetische Avatare — ist das, was dasselbe Zimmer unterschiedliche Lektionen lehren ließ.",
    ],
    gallery: [
      {
        alt: "Die Web-Konsole der Lehrkraft mit der Patientenauswahl — sechs Profile, darunter Lina, Alex, Julia, Fatima, Daniel und Carlos — mit den Stammdaten von Carlos García.",
        caption:
          "Die Konsole der Lehrkraft: Auswahl eines von sechs Patientenprofilen (oder eines zufälligen Patienten), jeweils mit eigenen Stammdaten und Fehlerszenarien.",
      },
      {
        alt: "Weiter Blick in das virtuelle Krankenzimmer von der Tür aus — ein Bett am Fenster, Rollstuhl, Rollator, Monitore und ein Pflegewagen.",
        caption:
          "Das Zimmer, das der Auszubildende durchsucht — bewusst mit zu findenden Gefahren eingerichtet, spielbar in VR oder im Desktop-Modus.",
      },
    ],
  },

  "aog-moldova": {
    title: "AOG Moldova",
    summary:
      "Eine produktive Landingpage für die 24/7-Notfalllogistik von Luftfahrtteilen in Moldau — mit dreisprachiger Oberfläche und einem serverlosen Anfrageformular, das dringende Anfragen direkt an das Einsatzteam leitet.",
    overview:
      "AOG Moldova ist eine Single-Page-Site für den Aircraft-on-Ground-Logistikdienst von UniversCargo am Flughafen Chișinău, wo sich der Weg eines Ersatzteils in Minuten bemisst. Es ist eine statische HTML-Seite mit einer Netlify-Function hinter dem Anfrageformular, die jeden Kontaktkanal — Telefon, WhatsApp, Telegram, Viber, E-Mail — auf den kürzesten Weg zwischen einem gestrandeten Betreiber und einer Antwort verdrahtet. Das Ganze besteht aus einer HTML-Datei plus einem serverlosen E-Mail-Handler, mit EN/RO/RU-Oberfläche und ohne Build-Schritt.",
    role: "Alleiniger Designer & Entwickler",
    problem:
      "Wenn ein Flugzeug am Boden bleibt, muss der Betreiber sofort ein Logistikteam erreichen und Versanddetails mit möglichst wenig Reibung übermitteln. Diese Seite ist genau dieser Einstiegspunkt — eine schnell ladende Seite, die verfügbare Leistungen sichtbar macht und die Anfrage auf ein Formular oder einen Tipp-zum-Anrufen reduziert.",
    context:
      "Produktivarbeit für ein echtes Unternehmen (UniversCargo). Die jüngste Commit-Historie zeigt echte Härtung: Netlify-Formularanbindung, Resend-Domain-Einrichtung, eine Telegram-Integration, Iterationen an den E-Mail-Texten sowie SEO- und Sicherheitsarbeit.",
    decisions: [
      {
        title: "Kein Build, eine einzige Datei",
        detail:
          "Tailwind wird vom CDN geladen und alle Styles und Skripte sind inline, sodass die „App“ eine einzige deploybare HTML-Datei plus eine Function ist. Für eine Seite, deren einzige Aufgabe ein schneller Kontaktweg ist, verdiente kein Framework sein Gewicht.",
      },
      {
        title: "Nach Rolle zweisprachiger E-Mail-Fluss",
        detail:
          "Eine serverlose Function verschickt zwei E-Mails: eine russischsprachige Anfrage an das Einsatzteam mit dem Kunden als Antwortadresse und eine englische automatische Bestätigung an den Kunden — eine bewusste Trennung der Zielgruppen.",
      },
    ],
    implementation: [
      {
        heading: "Static-first, eine dynamische Nahtstelle",
        body: [
          "Das Frontend ist eine einzige, handgeschriebene index.html mit Inline-Styles, Inline-Tailwind-Konfiguration und Vanilla-JS für Mehrsprachigkeit, Scroll-Effekte und Formularversand. Das einzige dynamische Element ist eine Netlify-Function, die den Formular-POST empfängt, JSON parst und zwei Resend-E-Mails auslöst. Geheimnisse kommen aus Umgebungsvariablen; es gibt keine Datenbank und keinen Zustand über die aktuelle Sprache hinaus.",
        ],
      },
    ],
    outcomes: [
      "Ausgeliefert und live im Produktivbetrieb unter aog.md, mit einem an eine funktionierende Resend-E-Mail-Pipeline angebundenen Anfrageformular.",
      "Dreisprachige Reichweite (EN/RO/RU) für ein moldauisches/GUS-Publikum, umgesetzt ohne Mehrsprachigkeits-Framework.",
      "SEO- und Social-Share-Metadaten vorhanden für die Auffindbarkeit bei AOG-bezogenen Suchen.",
    ],
    lessons: [
      "Für eine Seite, deren ganze Aufgabe ein schneller Kontaktweg ist, genügte ein Ansatz ohne Build aus einer einzigen Datei plus einer serverlosen Function — kein Framework verdiente hier sein Gewicht.",
    ],
  },

  "personal-portfolio": {
    title: "Persönliches Portfolio",
    summary:
      "Ein typografiegeführtes persönliches Portfolio auf Next.js 15 und Tailwind v4 — Inhalt vollständig von der Darstellung getrennt und jede visuelle Entscheidung auf eine einzige Token-Datei reduziert.",
    overview:
      "Ein redaktionelles Portfolio, das zurückhaltend und bewusst wirken soll statt effekthascherisch. Inhalte liegen als typisierte Datenobjekte vor, die Routen, Sitemap und verwandte Links automatisch speisen, und das gesamte Designsystem ist eine einzige Datei aus CSS-Tokens — sodass sich Text wie Erscheinungsbild an einer Stelle ändern lassen, nicht verstreut im Markup. (Diese Seite.)",
    role: "Alleiniger Designer & Entwickler",
    problem:
      "Die meisten Portfolio-Vorlagen verweben Inhalt mit Markup und verstreuen das Styling über Komponenten, sodass jede Änderung zur Ausgrabung wird. Dieses hier behandelt die Seite als kleines Produkt: typisierte Inhalte als Quelle der Wahrheit, ein Designsystem in einer Datei und wiederverwendbare Vorlagen für Fallstudien und Artikel.",
    context:
      "Ein persönliches Projekt, das eine Figma-Grundlage erweitert — strukturell fertig und typisiert, aber noch vor dem Deploy.",
    decisions: [
      {
        title: "Inhalt von der Darstellung entkoppelt",
        detail:
          "Typisierte Datenobjekte (Projekte, Artikel, Werdegang, Site) speisen Routen, Sitemap und verwandte Links, sodass das Hinzufügen eines Projekts oder Artikels ein einzelnes Daten-Anhängen ist statt einer Markup-Änderung.",
      },
      {
        title: "Designsystem in einer Datei",
        detail:
          "Jeder visuelle Token — Farbe, fluide Typo-Skala, Abstände, Radien, Schatten, Bewegung — ist einmal in globals.css unter Tailwind v4s @theme definiert, sodass ein vollständiges Re-Theming eine Änderung in einer einzigen Datei ist.",
      },
    ],
    outcomes: [
      "Eine vollständige, statisch gerenderte Seite (sechs Bereiche plus Vorlagen für Fallstudien und Artikel je Slug), bei der das Hinzufügen eines Eintrags ein einzelnes Daten-Anhängen ist.",
      "Barrierefreiheit und SEO an der Quelle gelöst: Unterstützung für reduzierte Bewegung, ARIA-verdrahtete Formulare, Open Graph, Sitemap/Robots und strukturierte JSON-LD-Daten.",
    ],
    lessons: [
      "Eine nicht verfügbare Eingabe hinter einer einzigen Datei zu isolieren, verwandelte eine Unbekannte in einen einzeiligen Abgleich statt in einen Blocker — die Entscheidung, die den Bau in Bewegung hielt.",
    ],
  },

  "rent-tracker": {
    title: "Rent Tracker",
    summary:
      "Eine Full-Stack-Flask-App, die kleinen Vermietern hilft, Wohnungen, Mieter und die monatliche Miete zu verfolgen, und sie über automatische Telegram- und E-Mail-Erinnerungen an unbezahlte Monate erinnert.",
    overview:
      "Rent Tracker ist eine Web-App zur Mietverwaltung, gebaut mit einem Teammitglied für ein Full-Stack-Modul an der HWR Berlin. Sie deckt die tägliche Verwaltung eines kleinen Vermieters ab — Wohnungen, Mieter, Verträge und Zahlungen je Monat — und ergänzt ein Erinnerungssystem, das berechnet, welche Mieten noch offen sind, und sie zu einem von jedem Nutzer selbst gewählten Zeitplan über Telegram oder E-Mail hinausschickt.",
    role: "Mitentwickler (2er-Team)",
    problem:
      "Kleine private Vermieter erfassen Miete in Tabellen oder im Kopf und verlieren den Überblick, welcher Mieter welchen Monat bezahlt hat. Rent Tracker zentralisiert diese Erfassung und verwandelt „Haben sie gezahlt?“ in eine automatische monatliche Erinnerung.",
    context:
      "Ein Modul „Full-Stack Web Development“ an der HWR Berlin, Sommersemester 2025 (das Projekt lief von April bis Juli 2025). Wir beide teilten die Arbeit ziemlich gleichmäßig über Routen, den Erinnerungsdienst und die Integrationen auf.",
    process: [
      {
        heading: "Berechnen, was offen ist",
        body: [
          "Die Kernlogik kapselt die Erinnerungsberechnung in einem einzigen Dienst: Das Fenster unbezahlter Mieten wird über einen gleitenden Bereich von Monaten berechnet und gegen eine Menge bereits bezahlter (Wohnung, Monat)-Paare für schnelle Abfragen abgeglichen. Ein nächtlicher Job verteilt die Erinnerungen dann an die von jedem Nutzer gewählten Kanäle.",
        ],
        list: [
          "CRUD für Wohnungen, Mieter, Verträge und Zahlungen, je Nutzer abgegrenzt",
          "Signierte, zeitlich begrenzte Tokens für E-Mail-Bestätigung und Passwort-Reset",
          "Erinnerungstag je Nutzer sowie Umschalter für die Kanäle Telegram/E-Mail",
        ],
      },
    ],
    decisions: [
      {
        title: "Kanalunabhängige Erinnerungen",
        detail:
          "Die Zustellung wird durch Flags je Nutzer (use_email / use_telegram) und ein Erinnerungstag-Feld gesteuert, sodass derselbe nächtliche Job an einen oder beide Kanäle verteilen kann. Ein eigenständiger Telegram-Bot pollt eine token-authentifizierte JSON-API nach heute fälligen Nutzern.",
      },
    ],
    outcomes: [
      "Eine funktionierende App mit zwei Integrationen (Telegram-Bot + SendGrid-E-Mail) auf einem Flask/SQLite-Stack ausgeliefert, mit Authentifizierung, E-Mail-Bestätigung und token-basiertem Passwort-Reset.",
      "Fristgerecht fertiggestellt und eingereicht, mit umfangreicher Dokumentation — Architektur, Datenmodell, Designentscheidungen, drei Runden Figma-Iterationen und einer Nutzerevaluation.",
    ],
    lessons: [
      "Die Persistenzschicht war am Ende zwischen SQLAlchemy für das Nutzermodell und einer handgeschriebenen rohen SQLite-Schicht für alles andere aufgeteilt — damals praktisch, aber eine Inkonsistenz, die ich bei einer Überarbeitung vereinheitlichen würde.",
      "Der Umfang der Studienarbeit bedeutete, ohne automatisierte Testsuite oder CI auszuliefern — was ich beim nächsten Mal als nicht verhandelbar behandeln würde.",
    ],
  },

  "receipt-tracker": {
    title: "Receipt Tracker",
    summary:
      "Eine Android-App, die Papierbelege mit geräteinterner OCR scannt, den Betrag extrahiert und kategorisiert und Ausgaben in Firebase für eine monatliche, diagrammbasierte Auswertung speichert.",
    overview:
      "Receipt Tracker ist eine Kotlin-Android-App, die einen fotografierten Beleg mithilfe der Offline-OCR von ML Kit und einer Reihe von Regex- und Schlüsselwortregeln in eine kategorisierte Ausgabe verwandelt und diese je Nutzer mit Firebase Firestore synchronisiert. Statistik-Ansichten schlüsseln die monatlichen Ausgaben nach Kategorie mit Kreis- und Balkendiagrammen auf. Allein für ein Universitätsmodul gebaut, mit bewusst auf lokale Händler abgestimmter Kategorisierung statt eines generischen Modells.",
    role: "Alleiniger Entwickler",
    problem:
      "Alltägliche Bar- und Kartenausgaben manuell zu erfassen ist mühsam und fehleranfällig. Die App entfernt den Tippschritt, indem sie die Summe direkt vom Beleg liest und sie unter einer sinnvollen Kategorie ablegt.",
    context:
      "Ein Modul „App Development in Android“ an der HWR Berlin, Sommersemester 2025, eingereicht am 16. August 2025 als funktionsvollständige v1.0 mit signiertem Release-APK.",
    decisions: [
      {
        title: "Geräteinterne OCR, transparentes Parsen",
        detail:
          "Die gesamte Inferenz läuft geräteintern über ML Kit. Ein währungsbewusster Betrags-Parser durchsucht zuerst €/EUR-Zeilen, normalisiert die europäische Zahlenformatierung und greift nur dann auf die größte Zahl zurück, wenn kein währungsmarkierter Betrag gefunden wird — die Cloud-Persistenz ist auf Firestore beschränkt.",
      },
      {
        title: "Lokalisierte, regelbasierte Kategorien",
        detail:
          "Die Kategorieerkennung ist eine transparente Schlüsselwort-Nachschlagetabelle, abgestimmt auf lokale Händlernamen — bewusst lokalisiert statt ML-basiert.",
      },
    ],
    outcomes: [
      "Eine funktionierende, funktionsvollständige v1.0 mit signiertem Release-APK zur Einreichung ausgeliefert.",
      "Durchgängige Pipeline Scannen → Parsen → Bestätigen → Speichern, bei der die OCR vollständig geräteintern läuft, mit Cloud-Persistenz über Firestore.",
      "Gesamter geplanter Umfang umgesetzt: Authentifizierung, Scannen, OCR, Auto-Kategorisierung, manuelle Erfassung, Verlauf, Monatsdiagramme sowie Bearbeiten/Löschen.",
    ],
  },
};

/* -------------------------------------------------------------- education */

const education: Record<string, TimelineTranslation> = {
  "edu-hwr": {
    role: "B.Sc. Wirtschaftsinformatik",
    location: "Berlin, Deutschland",
    end: "Heute",
    summary:
      "Wo Informatik auf Betriebswirtschaft trifft — von der Frage, wie Unternehmenssoftware gebaut wird, bis dahin, warum sie es wert ist, gebaut zu werden.",
    highlights: [
      "**94 %** Notendurchschnitt; Auszeichnung als HWR-Talent, unter den besten **4 %** des Jahrgangs.",
      "**2.** Platz, Manchester Innovation Challenge 2026; **3.** Platz, University of Liverpool Innovation Challenge 2025.",
    ],
  },
  "edu-ntu": {
    role: "Austauschsemester — Algorithmen & Mathematik",
    location: "Singapur",
    start: "Aug 2026",
    end: "Dez 2026",
    summary:
      "Ein Semester an der NTU (QS World University Ranking **#12**) mit Schwerpunkt auf den mathematischen Grundlagen hinter modernem maschinellem Lernen.",
    highlights: [
      "Fachlicher Schwerpunkt: Wahrscheinlichkeitsrechnung, höhere Mathematik und Algorithmen des maschinellen Lernens.",
    ],
  },
  "edu-rmit": {
    role: "Austauschsemester — Cybersicherheit & Blockchain",
    location: "Melbourne, Australien",
    start: "Juli 2025",
    end: "Jan 2026",
    summary:
      "Ein praxisnahes Semester — vom Ausnutzen echter Schwachstellen bis zum Bau dezentraler Anwendungen mit Smart Contracts und On-Chain-Logik.",
    highlights: [
      "**4,0 / 4,0** GPA.",
      "Mit dem PROMOS-Stipendium ausgezeichnet.",
      "Fachlicher Schwerpunkt: praktische Cybersicherheit, Blockchain-Anwendungen und Smart Contracts.",
    ],
  },
  "edu-tu-berlin": {
    role: "B.Sc. Informatik (frühere Studien)",
    location: "Berlin, Deutschland",
    summary:
      "Ein Jahr informatischer Grundlagen mit Statistik, Datenstrukturen, Rechnerorganisation und grundlegender Programmierung.",
  },
};

/* ------------------------------------------------------------- experience */

const experience: Record<string, TimelineTranslation> = {
  "exp-sap": {
    role: "Werkstudent — Signavio Process Mining Associate",
    location: "Berlin, Deutschland",
    start: "Dez 2024",
    end: "Heute",
    summary:
      "Process Mining, Automatisierung, Governance und operative Verbesserung über komplexe Unternehmensprozesse hinweg.",
    highlights: [
      "Manuelle Bearbeitung um **~90 %** über **1.000+** Lizenz- und Zugriffsfälle reduziert, indem die postfach- und E-Mail-basierte Bearbeitung durch einen automatisierten Governance-Workflow ersetzt wurde.",
      "Einen internen BPM-Hackathon in einem **4-köpfigen** Team unter **170+** Teilnehmenden gewonnen, mit einer datengetriebenen P2P-Lösung zur Vermeidung von Frühzahlungen.",
      "Einen Massenaktualisierungs-Workflow im SAP Collaboration Hub für unternehmensweite Änderungen von Modellattributen bereitgestellt.",
      "End-to-End-Workflows in O2I und P2P gemeinsam mit Prozessverantwortlichen sowie Stakeholdern aus Automatisierung, Compliance und IT analysiert, um Mining- und Automatisierungspotenziale sichtbar zu machen.",
    ],
  },
  "exp-mercedes": {
    role: "Werkstudent — Digitale Transformation & Litigation Operations",
    location: "Berlin, Deutschland",
    start: "Jan 2024",
    end: "Dez 2024",
    summary:
      "Geschäftsprozesse in der Rechtsstreit-Bearbeitung automatisiert und modelliert und dabei manuelle, fehleranfällige Abläufe in zuverlässige Workflows verwandelt.",
    highlights: [
      "Manuelles E-Mail-Sortieren für zwei Mitarbeitende beseitigt — **~2 Stunden** pro Tag gespart und **~150** monatliche Fehler auf **null** reduziert — mit einem Kategorisierungs-Workflow auf Basis von SAP Signavio, dem unternehmenseigenen Data Lake und Power Automate.",
      "Manuellen Aufwand in ausgewählten Workflows durch Automatisierung um bis zu **85 %** reduziert.",
      "Daten- und Prozesstransparenz verbessert, indem operative Daten mit Python und JavaScript analysiert, APIs integriert und Workflows modelliert wurden.",
    ],
  },
  "exp-world-triathlon": {
    role: "International Technical Official — Ehrenamt",
    organization: "World Triathlon",
    location: "International",
    start: "Aug 2022",
    end: "Heute",
    summary:
      "Operative Leitung bei großen internationalen Sportveranstaltungen — unter hartem Zeitdruck und vor einer Vielzahl von Beteiligten.",
    highlights: [
      "**11** internationale Veranstaltungen in **10** Ländern als Kampfrichter unterstützt, darunter die World Triathlon Championship Series, Weltmeisterschaften, die T100 World Tour und World-Cup-Events.",
      "Teams von **3–8** internationalen Technical Officials während Vorbereitung und Veranstaltungstagen geleitet, mit Berichtslinie an den Head of Operations von World Triathlon.",
    ],
  },
};

/* ------------------------------------------------------------------ about */

const about = en.about;

export const de: RawContent = {
  site: {
    ...en.site,
    role: "Wirtschaftsinformatik",
    title:
      "Denis Cercasin — Wirtschaftsinformatik, Prozesse & Automatisierung",
    tagline:
      "Wirtschaftsinformatik-Student mit Erfahrung in Unternehmenssoftware, Prozessautomatisierung und datengetriebener Transformation.",
    description:
      "Denis Cercasin ist Wirtschaftsinformatik-Student mit Erfahrung bei SAP und Mercedes-Benz in Process Mining, Automatisierung, Datenanalyse und digitaler Transformation. Ausgewählte Projekte, Texte und Hintergrund.",
    location: "In Europa beheimatet · zurzeit in Singapur",
    availability: "Offen für ein 6-monatiges Praktikum ab Januar 2027",
  },
  socials: en.socials.map((s) =>
    s.label === "Email" ? { ...s, label: "E-Mail" } : s,
  ),
  projects: mergeProjects(en.projects, projects),
  articles: en.articles,
  about: {
    ...about,
    intro: {
      mission:
        "Ich baue an der Nahtstelle zwischen Software und den Gründen, aus denen Menschen sie brauchen — dort, wo aus einer technischen Entscheidung eine Prozessentscheidung und daraus eine Geschäftsentscheidung wird.",
      summary:
        "Ich bin Wirtschaftsinformatik-Student mit Erfahrung bei SAP und Mercedes-Benz in Process Mining, Automatisierung und digitaler Transformation. Mir liegen Prozesse am Herzen, die ehrlich zeigen, wo sie Zeit verlieren — und die unscheinbaren Datenmodelle unter den Werkzeugen, die sie in Ordnung bringen.",
    },
    credo: [
      "Wert ist die einzige Währung.",
      "Über den Tellerrand hinaus.",
      "Bau, was zählt.",
      "Persönlichkeit zählt.",
    ],
    biography: [
      "Hallo, ich bin Denis Cercasin, Student der Wirtschaftsinformatik an der HWR Berlin. Ich arbeite irgendwo zwischen Technik und Wirtschaft, mit dem Anspruch, Probleme richtig zu verstehen, bevor ich sie zu lösen versuche.",
      "Ich bin in Moldau aufgewachsen und habe in Deutschland, der Schweiz, Australien und Singapur studiert. Neue Orte, neue Systeme, neue Menschen. Ich mag es, in unbekannte Umgebungen einzutauchen und sie schnell zu durchdringen.",
      "Meine Arbeit führte mich von der Prozessautomatisierung bei Mercedes-Benz zu Process Mining und Automatisierung bei SAP — begleitet von Universitätsprojekten in Software, Daten, Cybersicherheit und maschinellem Lernen. Andere Werkzeuge, dasselbe Prinzip: etwas Nützliches bauen.",
      "Ich habe viel vor. Umso schöner, wenn wir einiges davon gemeinsam erreichen.",
    ],
    values: [
      {
        title: "Reinhängen und bescheiden bleiben",
        detail: "Die Arbeit machen, weiter lernen, die Ergebnisse sprechen lassen.",
      },
      {
        title: "Schnell scheitern",
        detail: "Ausprobieren, kaputt machen, daraus lernen, verbessern.",
      },
      {
        title: "Harte Arbeit schlägt alles",
        detail: "Beständigkeit kommt weiter als gelegentliche Genialität.",
      },
      {
        title: "Einfach halten",
        detail:
          "Wenn es zu viel Erklärung braucht, ist es wahrscheinlich zu kompliziert.",
      },
    ],
    areas: [
      {
        label: "Prozesse & Automatisierung",
        detail:
          "Process Mining, BPMN-Modellierung und Workflow-Automatisierung, die manuelle Mühsal beseitigt.",
      },
      {
        label: "Softwareentwicklung",
        detail:
          "Python, JavaScript, SQL und API-Integration — der Kitt, der Prozesse zum Laufen bringt.",
      },
      {
        label: "Daten & Analyse",
        detail:
          "Operative Daten mit Power BI, pandas und sauberen Modellen in Sichtbarkeit verwandeln.",
      },
      {
        label: "Digitale Transformation",
        detail:
          "Zwischen Prozessverantwortlichen, Compliance und IT übersetzen, damit Veränderung Bestand hat.",
      },
      {
        label: "Business",
        detail:
          "Daten und Prozesse lesen und eine technische Argumentation so aufbauen, dass ein Unternehmen ihr vertraut.",
      },
    ],
    toolkit: [
      { label: "Entwicklung", items: en.about.toolkit[0].items },
      { label: "Prozesse & Automatisierung", items: en.about.toolkit[1].items },
      { label: "Daten & Analyse", items: en.about.toolkit[2].items },
      { label: "Bereiche", items: en.about.toolkit[3].items },
    ],
    beyond: [
      {
        kind: "Triathlon",
        title: "Nationaler\nVizemeister",
        stat: "2021",
        statLabel: "",
        detail: "Olympische Distanz.\nGestartet als Teil der Nationalmannschaft.",
      },
      {
        kind: "Schwimmen",
        title: "Bosporus-Schwimmen zwischen zwei Kontinenten",
        stat: "6,5 km",
        detail: "Von Asien nach Europa, 2022. Die längsten 49 Minuten meines Lebens.",
      },
      {
        kind: "Lateinamerikanischer Tanz",
        title: "Wettkampf-Latein",
        stat: "3.",
        statLabel: "",
        detail:
          "Ein Podestplatz bei den BTDS Berlin Open und Qualifikation für die ETDS London.",
      },
      {
        kind: "Auf der Landkarte",
        title: "Besuchte Länder",
        stat: "35",
        statLabel: "",
        detail:
          "Und es werden mehr.\nEin paar neue asiatische Länder kommen bald dazu.",
      },
      {
        kind: "Vor Ort",
        title: "World-Triathlon-Veranstaltungen",
        stat: "11",
        statLabel: "",
        detail:
          "International Technical Official.\nGenug Zeit am Streckenrand, dass sich manche der Elite-Athleten inzwischen wie Freunde anfühlen.",
      },
      {
        kind: "Basketball",
        title: "Kantonale Basketballmannschaft",
        stat: "U16",
        statLabel: "Solothurn, Schweiz",
        detail:
          "In meinem Austauschjahr in Solothurn für die U16-Basketballmannschaft des Kantons gespielt.",
      },
    ],
  },
  experience: {
    ...en.experience,
    education: mergeTimeline(en.experience.education, education),
    experience: mergeTimeline(en.experience.experience, experience),
    skillGroups: [
      { label: "Entwicklung", items: en.experience.skillGroups[0].items },
      {
        label: "Prozesse & Automatisierung",
        items: en.experience.skillGroups[1].items,
      },
      { label: "Daten & Analyse", items: en.experience.skillGroups[2].items },
      {
        label: "Methoden & Zusammenarbeit",
        items: en.experience.skillGroups[3].items,
      },
    ],
    achievements: [
      {
        title: "Manchester Innovation Challenge: 2. Platz",
        detail:
          "Prototyp für Manchester City Football Club zur Straffung des Betriebs und zur Fangewinnung mit ML-Modellen.",
        year: "2026",
      },
      {
        title: "Gewinner des BPM-Hackathons (SAP)",
        detail:
          "Datengetriebene P2P-Lösung zur Vermeidung von Frühzahlungen; 4-köpfiges Team unter 170+ Teilnehmenden.",
        year: "2025",
      },
      {
        title: "HWR-Talent: unter den besten 4 % des Jahrgangs",
        detail:
          "Auszeichnung für einen Notendurchschnitt von 94 % im Studiengang Wirtschaftsinformatik.",
        year: "2025",
      },
      {
        title: "University of Liverpool Innovation Challenge: 3. Platz",
        detail: "Ein funktionierender PoC eines KI-gestützten Gesundheitsberaters.",
        year: "2025",
      },
    ],
    languages: [
      { name: "Englisch", level: "Fließend (C1)" },
      { name: "Deutsch", level: "Fließend (C1)" },
      { name: "Spanisch", level: "Mittelstufe (B1)" },
      { name: "Rumänisch", level: "Fließend (C1)" },
      { name: "Russisch", level: "Muttersprache (C2)" },
    ],
  },
};
