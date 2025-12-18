function extractEmail(text) {
  const match = text.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/
  );
  return match ? match[0] : "Not Found";
}

function extractPhone(text) {
  const match = text.match(/\+?\d[\d\s\-]{8,15}/);
  return match ? match[0] : "Not Found";
}

module.exports = { extractEmail, extractPhone };
