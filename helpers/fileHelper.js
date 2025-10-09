const fs = require("fs");

function readJSON(filePath) {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
}

function writeJSON(filePath, content) {
  fs.writeFileSync(filePath, JSON.stringify(content, null, 2));
}

module.exports = { readJSON, writeJSON };
