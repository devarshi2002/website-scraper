const readline = require("readline");
const { scraper } = require("./scraper");
const { saveToFile } = require("./writer");
const { isValidate } = require("./validator");
const { searchQueryToUrls } = require("./search");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question(
  "Enter website URLs:\n",
  async (input) => {

    let urls = [];

    if (input.includes("http")) {
      urls = input.split(",").map(u => u.trim());
    }
    else {
      urls = searchQueryToUrls(input);
      console.log("🔍 Generated URLs from search query:", urls);
    }

    const results = [];

    for (let url of urls) {
      const isValid = await isValidate(url);

      if (!isValid) {
        console.log(`Invalid or unreachable URL: ${url}`);
        continue;
      }

      const data = await scraper(url);
      if (data) {
        results.push(data);
      }
    }

    saveToFile(results);
    console.log("Data extraction completed");

    rl.close();
  }
);
