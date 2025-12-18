function searchQueryToUrls(query) {
  const words = query.split(" ");
  return words
    .filter(w => w.length > 4)
    .slice(0, 3)
    .map(w => `https://${w}.com`);
}

module.exports = { searchQueryToUrls };
