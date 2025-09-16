require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.PG_USER || 'default_user',
  host: process.env.PG_HOST || 'localhost',
  database: process.env.PG_DATABASE || 'default_db',
  password: process.env.PG_PASSWORD || 'default_password',
  port: parseInt(process.env.PG_PORT, 10) || 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};