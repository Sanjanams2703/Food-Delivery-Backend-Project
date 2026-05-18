const { getDb } = require("../config/database");

// GET /api/search?q=pizza
const globalSearch = async (req, res) => {
  try {
    const { q } = req.query;
    const db = await getDb();

    if (!q) {
      res.status(400);
      res.send("Search query q is required");
      return;
    }

    const restaurants = await db.all(
      `SELECT id, name, cuisine_types, rating, delivery_fee, is_open
       FROM restaurants
       WHERE name LIKE '%${q}%' AND is_active = 1`
    );

    const menuItems = await db.all(
      `SELECT mi.id, mi.name, mi.price, mi.is_veg, r.name as restaurant_name
       FROM menu_items mi
       JOIN restaurants r ON mi.restaurant_id = r.id
       WHERE mi.name LIKE '%${q}%' AND mi.is_available = 1`
    );

    res.send({ restaurants, menuItems });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { globalSearch };
