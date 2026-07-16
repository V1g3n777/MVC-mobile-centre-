const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../DB/products.json');

function readProducts() {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

function getBrandsFromProducts() {
  return [...new Set(readProducts().map(function (p) { return p.brand; }))].sort();
}

const ProductModel = {
  getAll() {
    return readProducts();
  },

  getById(id) {
    return readProducts().find(function (p) { return p.id === String(id); });
  },

  getBySlug(slug) {
    return readProducts().find(function (p) { return p.slug === slug; });
  },

  getUniqueCategories() {
    const products = readProducts();
    return [...new Set(products.map(function (p) { return p.categorySlug; }))];
  },

  getBrands() {
    return getBrandsFromProducts();
  },

  filter(options) {
    const {
      category = 'all',
      brand = 'all',
      minPrice,
      maxPrice,
      search = '',
      sort = 'default',
      inStock,
      isNew,
      minRating,
    } = options;

    let products = readProducts();

    if (category && category !== 'all') {
      products = products.filter(function (p) { return p.categorySlug === category; });
    }

    if (brand && brand !== 'all') {
      products = products.filter(function (p) { return p.brand === brand; });
    }

    if (minPrice !== undefined && minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      products = products.filter(function (p) { return p.price >= Number(minPrice); });
    }

    if (maxPrice !== undefined && maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      products = products.filter(function (p) { return p.price <= Number(maxPrice); });
    }

    if (search) {
      const query = search.toLowerCase();
      products = products.filter(function (p) {
        return p.title.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query);
      });
    }

    if (inStock === '1') {
      products = products.filter(function (p) { return p.inStock > 0; });
    }

    if (isNew === '1') {
      products = products.filter(function (p) { return p.isNew; });
    }

    if (minRating !== undefined && minRating !== '' && !Number.isNaN(Number(minRating))) {
      products = products.filter(function (p) { return p.rating >= Number(minRating); });
    }

    if (sort === 'asc') {
      products.sort(function (a, b) { return a.price - b.price; });
    } else if (sort === 'desc') {
      products.sort(function (a, b) { return b.price - a.price; });
    } else if (sort === 'rating') {
      products.sort(function (a, b) { return b.rating - a.rating; });
    }

    return products;
  },
};

module.exports = ProductModel;
