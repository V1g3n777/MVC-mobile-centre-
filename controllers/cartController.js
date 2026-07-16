const ProductModel = require('../models/productModel');

function getCart(req) {
  if (!req.session.cart) {
    req.session.cart = [];
  }
  return req.session.cart;
}

function saveCart(req, cart) {
  req.session.cart = cart.map(function (item) {
    return {
      productId: String(item.productId),
      quantity: Number(item.quantity),
    };
  });
}

const cartController = {
  index(req, res) {
    const cart = getCart(req);
    const items = cart
      .map(function (item) {
        const product = ProductModel.getById(item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          subtotal: product.price * item.quantity,
        };
      })
      .filter(Boolean);

    const total = items.reduce(function (sum, item) {
      return sum + item.subtotal;
    }, 0);

    res.render('cart/basket', {
      title: 'Your Basket - Mobile Centre',
      items,
      total,
      message: req.session.cartMessage || null,
    });
    delete req.session.cartMessage;
  },

  add(req, res) {
    const product = ProductModel.getById(req.params.id);

    if (!product || product.inStock <= 0) {
      req.session.cartMessage = product ? 'Maximum stock reached for this product.' : 'Product is unavailable.';
      return res.redirect('/basket');
    }

    const cart = getCart(req);
    const productId = String(product.id);
    const existing = cart.find(function (item) {
      return String(item.productId) === productId;
    });

    if (existing) {
      if (existing.quantity < product.inStock) {
        existing.quantity += 1;
      } else {
        req.session.cartMessage = 'Maximum stock reached for this product.';
        saveCart(req, cart);
        return res.redirect('/basket');
      }
    } else {
      cart.push({ productId, quantity: 1 });
    }

    saveCart(req, cart);
    req.session.cartMessage = product.title + ' added to basket.';
    res.redirect('back');
  },

  remove(req, res) {
    const productId = String(req.params.id);
    const cart = getCart(req).filter(function (item) {
      return String(item.productId) !== productId;
    });

    saveCart(req, cart);
    req.session.cartMessage = 'Item removed from basket.';
    res.redirect('/basket');
  },

  update(req, res) {
    const productId = String(req.params.id);
    const quantity = Math.max(1, parseInt(req.body.quantity, 10) || 1);
    const product = ProductModel.getById(productId);

    const cart = getCart(req);
    const item = cart.find(function (entry) {
      return String(entry.productId) === productId;
    });

    if (item && product) {
      item.quantity = Math.min(quantity, product.inStock);
      saveCart(req, cart);
    }

    res.redirect('/basket');
  },
};

module.exports = cartController;
