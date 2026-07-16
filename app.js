require('dotenv').config();

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const session = require('express-session');

const { setLocals } = require('./middleware/locals');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const indexRouter = require('./routes/index');
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');
const cartRouter = require('./routes/cart');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// Session middleware (required before `setLocals` which reads `req.session`)
app.use(session({
	secret: process.env.SESSION_SECRET || 'keyboard cat',
	resave: false,
	saveUninitialized: false,
	cookie: { maxAge: 24 * 60 * 60 * 1000 } // 1 day
}));
app.use(setLocals);

app.use('/', indexRouter);
app.use('/products', productsRouter);
app.use('/', authRouter);
app.use('/basket', cartRouter);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
