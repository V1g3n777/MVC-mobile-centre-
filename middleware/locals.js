function setLocals(req, res, next) {
  const session = req.session || {};
  res.locals.user = session.user || null;
  const cart = session.cart || [];
  res.locals.cartCount = cart.reduce(function (sum, item) {
    return sum + Number(item.quantity || 0);
  }, 0);
  res.locals.currentPath = req.originalUrl ? req.originalUrl.split('?')[0] : '/';
  res.locals.title = res.locals.title || 'Mobile Centre';
  next();
}

module.exports = { setLocals };
