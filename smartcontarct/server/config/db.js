const { config } = require("dotenv");
const { createConnection } = require("mysql");
const { promisify } = require("util");

config();

const connection = createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "test",
});

connection.query = promisify(connection.query).bind(connection);

connection.end = promisify(connection.end).bind(connection);

connection.connect(function (err) {
  if (err) {
    console.log("error connecting: " + err.stack);
    return;
  }
  console.log("connected");
});

module.exports = connection;
