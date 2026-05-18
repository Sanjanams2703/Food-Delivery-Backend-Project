const { getDb } = require("../config/database");

// POST /api/addresses
const addAddress = async (req, res) => {
  try {
    const { type, address_line1, address_line2, city, state, pincode, latitude, longitude } = req.body;
    const userId = req.userId;
    const db = await getDb();

    if (!type || !address_line1 || !city || !state || !pincode || !latitude || !longitude) {
      res.status(400);
      res.send("type, address_line1, city, state, pincode, latitude and longitude are required");
      return;
    }

    if (!["home", "work", "other"].includes(type)) {
      res.status(400);
      res.send("type must be home, work or other");
      return;
    }

    const result = await db.run(
      `INSERT INTO addresses (user_id, type, address_line1, address_line2, city, state, pincode, latitude, longitude)
       VALUES (${userId}, '${type}', '${address_line1}', '${address_line2 || ""}', '${city}', '${state}', '${pincode}', ${latitude}, ${longitude})`
    );
    res.send({ addressId: result.lastID, message: "Address added successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/addresses
const getAddresses = async (req, res) => {
  try {
    const userId = req.userId;
    const db = await getDb();

    const addresses = await db.all(
      `SELECT * FROM addresses WHERE user_id = ${userId}`
    );
    res.send(addresses);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// PUT /api/addresses/:id/set-default
const setDefaultAddress = async (req, res) => {
  try {
    const userId = req.userId;
    const addressId = req.params.id;
    const db = await getDb();

    const address = await db.get(
      `SELECT * FROM addresses WHERE id = ${addressId} AND user_id = ${userId}`
    );

    if (address === undefined) {
      res.status(404);
      res.send("Address not found");
    } else {
      await db.run(`UPDATE addresses SET is_default = 0 WHERE user_id = ${userId}`);
      await db.run(`UPDATE addresses SET is_default = 1 WHERE id = ${addressId}`);
      await db.run(`UPDATE users SET default_address_id = ${addressId} WHERE id = ${userId}`);
      res.send("Default address updated successfully");
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { addAddress, getAddresses, setDefaultAddress };
