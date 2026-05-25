const newsSources = [
  {
    id: "tagesschau-allgemein",
    name: "tagesschau.de",
    category: "allgemein",
    type: "rss",
    url: "https://www.tagesschau.de/index~rss2.xml",
    rightsNote:
      "tagesschau.de RSS darf laut Hinweis nur unter bestimmten Bedingungen genutzt werden. Fuer kommerzielle Angebote Registrierung/Genehmigung pruefen."
  },
  {
    id: "tagesschau-wirtschaft",
    name: "tagesschau.de Wirtschaft",
    category: "wirtschaft",
    type: "rss",
    url: "https://www.tagesschau.de/wirtschaft/index~rss2.xml",
    rightsNote:
      "tagesschau.de RSS darf laut Hinweis nur unter bestimmten Bedingungen genutzt werden. Fuer kommerzielle Angebote Registrierung/Genehmigung pruefen."
  },
  {
    id: "tagesschau-technologie",
    name: "tagesschau.de Technologie",
    category: "technologie",
    type: "rss",
    url: "https://www.tagesschau.de/wissen/technologie/index~rss2.xml",
    rightsNote:
      "tagesschau.de RSS darf laut Hinweis nur unter bestimmten Bedingungen genutzt werden. Fuer kommerzielle Angebote Registrierung/Genehmigung pruefen."
  },
  {
    id: "heise-tech",
    name: "heise online",
    category: "technologie",
    type: "rss",
    url: "https://www.heise.de/rss/heise-atom.xml",
    rightsNote:
      "heise erlaubt laut RSS-Hinweisen die widerrufliche Uebernahme mit aktiven Links; Bilder aus Feeds nicht uebernehmen."
  },
  {
    id: "kicker-sport",
    name: "kicker",
    category: "sport",
    type: "rss",
    url: "https://www.kicker.de/news/rss",
    rightsNote:
      "Vor produktiver Nutzung die aktuellen RSS-/Nutzungsbedingungen von kicker pruefen."
  },
  {
    id: "vogue-mode",
    name: "Vogue Germany",
    category: "mode",
    type: "rss",
    url: "https://www.vogue.de/feed/rss",
    rightsNote:
      "Vor produktiver Nutzung die aktuellen RSS-/Nutzungsbedingungen von Vogue/Condé Nast pruefen."
  }
];

module.exports = newsSources;
