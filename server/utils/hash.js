const bcrypt = require('bcryptjs');

const hash = async (plaintext) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plaintext, salt);
};

const compare = async (plaintext, hashStr) => {
  return bcrypt.compare(plaintext, hashStr);
};

module.exports = { hash, compare };