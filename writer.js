const fs = require("fs");

function saveToFile(data) {
  fs.writeFileSync("output.json", JSON.stringify(data, null, 2));
}

module.exports = { saveToFile };
