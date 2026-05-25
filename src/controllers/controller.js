const knex = require('../database/index');
const moment = require('moment');
const config = require('../../config');

module.exports = {
  async registry(payload) {
    try {
      const temp = parseFloat(JSON.parse(payload).temperatura);
      const time = moment().utc().format();
      console.log(temp);
      console.log(time);
      await knex(config.table).insert({
        temperatura: temp,
        timestamp: time,
      });
    } catch (error) {
      throw error;
    }
  },

  async list(req, res) {
    try {
      const results = await knex
        .from(config.table)
        .orderBy('id', 'desc')
        .limit(1);
      return res.json(results);
    } catch (error) {
      throw error;
    }
  },
};
