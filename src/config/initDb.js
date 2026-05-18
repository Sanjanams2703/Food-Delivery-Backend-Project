const { getDb } = require("./database");
const fs = require("fs");
const path = require("path");

const initDatabase = async () => {
  const db = await getDb();

  // Run schema
  const schemaPath = path.join(__dirname, "../../database/schema.sql");
  const schema = fs.readFileSync(schemaPath, "utf8");
  await db.exec(schema);
  console.log("✅ Database schema ready");

  // Only seed if empty
  const result = await db.get("SELECT COUNT(*) as count FROM users");
  if (result.count === 0) {
    const seedsPath = path.join(__dirname, "../../database/seeds.sql");
    const seeds = fs.readFileSync(seedsPath, "utf8");
    await db.exec(seeds);
    console.log("✅ Seed data inserted");
  } else {
    console.log("ℹ️  Database already has data, skipping seed");
  }
};

module.exports = { initDatabase };
