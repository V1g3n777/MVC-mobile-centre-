const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../DB/categories.json');

const CategoryModel = {
  getAll() {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    return JSON.parse(raw);
  },
};

module.exports = CategoryModel;
