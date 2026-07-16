const createError = require('http-errors');
const ProductModel = require('../models/productModel');

const productController = {
  show(req, res, next) {
    const product = ProductModel.getBySlug(req.params.slug);

    if (!product) {
      return next(createError(404, 'Product not found'));
    }

    res.render('products/detail', {
      title: product.title + ' - Mobile Centre',
      product,
    });
  },
};

module.exports = productController;
