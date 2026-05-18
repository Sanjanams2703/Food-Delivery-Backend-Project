const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");

const dbPath = path.join(__dirname, "../../database/food_delivery.db");

let db = null;

const getDb = async () => {
  if (db === null) {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    await db.run("PRAGMA foreign_keys = ON");
  }
  return db;
};

module.exports = { getDb };
