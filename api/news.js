const { getNews, filterNews } = require("../lib/newsService");

module.exports = async function handler(request, response) {
  try {
    const category = request.query.category || "all";
    const items = filterNews(await getNews(), category);

    response.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=1800");
    response.status(200).json({
      updatedAt: new Date().toISOString(),
      refreshSeconds: 1800,
      category,
      items
    });
  } catch (error) {
    response.status(500).json({
      error: "NEWS_FETCH_FAILED",
      message: "Die News konnten gerade nicht geladen werden."
    });
  }
};
