const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: process.env.DB_HOST ?? "localhost",
  user: process.env.DB_USER ?? "memo_user",
  password: process.env.DB_PASSWORD ?? "memo_pass",
  database: process.env.DB_NAME ?? "memo_app",
  port: Number(process.env.DB_PORT ?? 3306),
});

module.exports = connection;
