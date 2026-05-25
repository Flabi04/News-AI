const { getNews, filterNews } = require("../../lib/newsService");

exports.handler = async (event) => {
  try {
    const category = event.queryStringParameters?.category || "all";
    const items = filterNews(await getNews(), category);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=0, s-maxage=1800, stale-while-revalidate=1800"
      },
      body: JSON.stringify({
        updatedAt: new Date().toISOString(),
        refreshSeconds: 1800,
        category,
        items
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        error: "NEWS_FETCH_FAILED",
        message: "Die News konnten gerade nicht geladen werden."
      })
    };
  }
};
