const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const newsList = document.querySelector("[data-news-list]");
const pageTitle = document.querySelector("[data-page-title]");
const bodyCategory = document.body.dataset.category || "all";

const categoryLabels = {
  all: "Top-News",
  allgemein: "Allgemein",
  sport: "Sport",
  wirtschaft: "Wirtschaft",
  technologie: "Technologie",
  mode: "Mode"
};

const fallbackNews = [
  {
    title: "Beispielmeldung: Nachrichtenfeed wird eingerichtet",
    source: "PulseNews Demo",
    publishedAt: new Date().toISOString(),
    category: "allgemein",
    summary:
      "Diese Karte erscheint, wenn lokal keine Serverless-API läuft. Online lädt PulseNews die konfigurierten RSS/API-Quellen und zeigt kurze eigene Einordnungen mit Original-Link.",
    originalUrl: "/quellen"
  },
  {
    title: "Sport, Wirtschaft, Technologie und Mode sind vorbereitet",
    source: "PulseNews Demo",
    publishedAt: new Date().toISOString(),
    category: "technologie",
    summary:
      "Die technische Struktur erkennt Kategorien, filtert doppelte Artikel und kann alle 30 bis 60 Minuten aktualisiert werden. Für echte Inhalte werden offizielle Feeds oder APIs verwendet.",
    originalUrl: "/quellen"
  },
  {
    title: "Sport-News werden über offizielle Quellen angebunden",
    source: "PulseNews Demo",
    publishedAt: new Date().toISOString(),
    category: "sport",
    summary:
      "Diese Demo-Karte steht für Sportmeldungen aus erlaubten RSS-Feeds oder APIs. Im Livebetrieb wird hier eine kurze eigene Einordnung mit Link zum Originalartikel angezeigt.",
    originalUrl: "/quellen"
  },
  {
    title: "Wirtschaftsfeeds sind für Märkte und Unternehmen vorbereitet",
    source: "PulseNews Demo",
    publishedAt: new Date().toISOString(),
    category: "wirtschaft",
    summary:
      "Die Wirtschaftsseite kann RSS/API-Daten abrufen, automatisch kategorisieren und doppelte Artikel entfernen. Volltexte werden nicht übernommen.",
    originalUrl: "/quellen"
  },
  {
    title: "Mode-News können über eigene Feedquellen laufen",
    source: "PulseNews Demo",
    publishedAt: new Date().toISOString(),
    category: "mode",
    summary:
      "Die Mode-Rubrik ist für kurze, neu formulierte Hinweise auf Originalartikel vorbereitet. Rechte und Nutzungsbedingungen der Publisher sollten vor dem Livegang geprüft werden.",
    originalUrl: "/quellen"
  }
];

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

function formatDate(value) {
  return new Intl.DateTimeFormat("de-DE", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function categoryClass(category) {
  return ["sport", "wirtschaft", "technologie", "mode"].includes(category) ? category : "allgemein";
}

function renderNews(items) {
  if (!newsList) {
    return;
  }

  const filtered = bodyCategory === "all" ? items : items.filter((item) => item.category === bodyCategory);
  const visibleItems = filtered.slice(0, bodyCategory === "all" ? 12 : 10);

  if (!visibleItems.length) {
    newsList.innerHTML = `
      <article class="news-card">
        <div class="card-body">
          <span class="tag allgemein">Keine Meldungen</span>
          <h3>Für diese Kategorie liegen gerade keine Artikel vor.</h3>
          <p>Prüfe später erneut oder ergänze in newsSources.js weitere offizielle Feeds und APIs.</p>
        </div>
      </article>
    `;
    return;
  }

  newsList.innerHTML = visibleItems
    .map((item, index) => {
      const category = categoryClass(item.category);
      return `
        <article class="${index === 0 && bodyCategory === "all" ? "lead-card " : ""}news-card" data-category="${category}">
          <div class="card-body">
            <span class="tag ${category}">${categoryLabels[item.category] || item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
            <div class="article-details">
              <span><i data-lucide="newspaper"></i>${item.source}</span>
              <span><i data-lucide="clock"></i>${formatDate(item.publishedAt)}</span>
            </div>
            <a class="read-more" href="${item.originalUrl}" target="_blank" rel="noopener noreferrer">
              Originalartikel lesen
              <i data-lucide="external-link"></i>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  window.lucide?.createIcons();
}

async function loadNews() {
  if (!newsList) {
    return;
  }

  if (pageTitle) {
    pageTitle.textContent = categoryLabels[bodyCategory] || "Top-News";
  }

  document.querySelectorAll(".category-filter .filter").forEach((link) => {
    const href = link.getAttribute("href");
    const isActive =
      (bodyCategory === "all" && href === "/") || (bodyCategory !== "all" && href === `/${bodyCategory}`);
    link.classList.toggle("active", isActive);
  });

  try {
    const response = await fetch(`/api/news?category=${encodeURIComponent(bodyCategory)}`);
    if (!response.ok) {
      throw new Error("News API unavailable");
    }
    const data = await response.json();
    renderNews(data.items || []);
  } catch (error) {
    renderNews(fallbackNews);
  }
}

window.addEventListener("load", () => {
  window.lucide?.createIcons();
  loadNews();
});
