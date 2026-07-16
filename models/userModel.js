const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_PATH = path.join(__dirname, '../DB/users.json');

function readUsers() {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeUsers(users) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(users, null, 4));
}

const UserModel = {
  findByEmail(email) {
    return readUsers().find((u) => u.email === email.toLowerCase());
  },

  findById(id) {
    return readUsers().find((u) => u.id === String(id));
  },

  create({ name, email, password }) {
    const users = readUsers();
    const user = {
      id: String(Date.now()),
      name,
      email: email.toLowerCase(),
      password: bcrypt.hashSync(password, 10),
      role: 'user',
    };
    users.push(user);
    writeUsers(users);
    return user;
  },

  verifyPassword(user, password) {
    return bcrypt.compareSync(password, user.password);
  },
};

module.exports = UserModel;
