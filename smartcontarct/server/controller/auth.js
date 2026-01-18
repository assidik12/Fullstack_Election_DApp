const db = require("../config/db");

exports.register = async (data) => {
  const sql = "INSERT INTO user SET ?";
  const result = await db.query(sql, [data]);
  return result;
};

exports.Login = async (data) => {
  const sql = "SELECT * FROM user WHERE email = ? AND password = ?";
  const result = await db.query(sql, [data.email, data.password]);
  return result;
};
