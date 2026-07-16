const UserModel = require('../models/userModel');

const authController = {
  showLogin(req, res) {
    if (req.session.user) {
      return res.redirect('/');
    }
    res.render('auth/login', { title: 'Login - Mobile Centre', error: null });
  },

  login(req, res) {
    const { email, password } = req.body;
    const user = UserModel.findByEmail(email);

    if (!user || !UserModel.verifyPassword(user, password)) {
      return res.render('auth/login', {
        title: 'Login - Mobile Centre',
        error: 'Invalid email or password',
      });
    }

    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    res.redirect('/');
  },

  showRegister(req, res) {
    if (req.session.user) {
      return res.redirect('/');
    }
    res.render('auth/register', { title: 'Register - Mobile Centre', error: null });
  },

  register(req, res) {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password) {
      return res.render('auth/register', {
        title: 'Register - Mobile Centre',
        error: 'All fields are required',
      });
    }

    if (password !== confirmPassword) {
      return res.render('auth/register', {
        title: 'Register - Mobile Centre',
        error: 'Passwords do not match',
      });
    }

    if (UserModel.findByEmail(email)) {
      return res.render('auth/register', {
        title: 'Register - Mobile Centre',
        error: 'Email is already registered',
      });
    }

    const user = UserModel.create({ name, email, password });
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    res.redirect('/');
  },

  logout(req, res) {
    req.session.destroy(function () {
      res.redirect(303, '/');
    });
  },
};

module.exports = authController;
