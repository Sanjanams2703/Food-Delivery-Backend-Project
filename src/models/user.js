const { getDb } = require("../config/database");

const getUserByEmail = async (email) => {
  const db = await getDb();
  return await db.get(`SELECT * FROM users WHERE email = '${email}'`);
};

const getUserById = async (id) => {
  const db = await getDb();
  return await db.get(`SELECT id, name, email, phone FROM users WHERE id = ${id}`);
};

const createUser = async (name, email, hashedPassword, phone) => {
  const db = await getDb();
  const result = await db.run(
    `INSERT INTO users (name, email, password, phone) 
     VALUES ('${name}', '${email}', '${hashedPassword}', '${phone}')`
  );
  return result.lastID;
};

module.exports = { getUserByEmail, getUserById, createUser };
