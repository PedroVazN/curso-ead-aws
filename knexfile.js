const config = require('./config');

module.exports = {
  development: {
    client: 'mysql2',
    connection: config.database,
  },
};
