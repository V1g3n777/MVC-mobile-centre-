const ProductModel = require('../models/productModel');

const homeController = {
  index(req, res) {
    const filters = {
      category: req.query.category || 'all',
      brand: req.query.brand || 'all',
      minPrice: req.query.minPrice || '',
      maxPrice: req.query.maxPrice || '',
      search: req.query.search || '',
      sort: req.query.sort || 'default',
      inStock: req.query.inStock || '',
      isNew: req.query.isNew || '',
      minRating: req.query.minRating || '',
    };

    const products = ProductModel.filter(filters);

    res.render('index', {
      title: 'Mobile Centre - Shop',
      products,
      categories: ProductModel.getBrands(),
      uniqueCategories: ProductModel.getUniqueCategories(),
      filters,
    });
  },
};

module.exports = homeController;
