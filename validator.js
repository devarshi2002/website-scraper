const validator = require("validator");
const axios = require("axios");

async function isValidate(url) {
  if (!validator.isURL(url)) {
    return false;
  }

  try {
    await axios.get(url, { timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}

module.exports = { isValidate };
