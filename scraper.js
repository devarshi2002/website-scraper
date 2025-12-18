const axios = require("axios");
const cheerio = require("cheerio");
const { extractEmail, extractPhone } = require("./extractor");

async function scraper(url) {
  try {
    const response = await axios.get(url);
    const $ = cheerio.load(response.data);

    const companyName =
      $("title").text() || $("h1").first().text() || "Not Found";

    const pageText = $("body").text();

    return {
      company_name: companyName.trim(),
      website: url,
      email: extractEmail(pageText),
      phone: extractPhone(pageText)
    };

  } catch (error) {
    console.log("Error scraping:", url);
    return null;
  }
}

module.exports = { scraper };
