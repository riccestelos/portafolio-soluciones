const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'solutions.json');

function ensureDb() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2), 'utf8');
  }
}

function readSolutions() {
  ensureDb();
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data || '[]');
}

function writeSolutions(solutions) {
  fs.writeFileSync(dbPath, JSON.stringify(solutions, null, 2), 'utf8');
}

module.exports = {
  readSolutions,
  writeSolutions,
  dbPath,
  ensureDb
};
