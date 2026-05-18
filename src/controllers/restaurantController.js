const { getDb } = require("../config/database");

// GET /api/restaurants
const getAllRestaurants = async (req, res) => {
  try {
    const { lat, lng, search } = req.query;
    const db = await getDb();

    if (!lat || !lng) {
      res.status(400);
      res.send("lat and lng query parameters are required");
      return;
    }

    let query = `SELECT * FROM restaurants WHERE is_active = 1`;

    if (search) {
      query += ` AND name LIKE '%${search}%'`;
    }

    const restaurants = await db.all(query);
    res.send(restaurants);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/restaurants/:id
const getRestaurantById = async (req, res) => {
  try {
    const restaurantId = req.params.id;
    const db = await getDb();

    const restaurant = await db.get(
      `SELECT * FROM restaurants WHERE id = ${restaurantId} AND is_active = 1`
    );

    if (restaurant === undefined) {
      res.status(404);
      res.send("Restaurant not found");
    } else {
      const categories = await db.all(
        `SELECT * FROM menu_categories WHERE restaurant_id = ${restaurantId} AND is_active = 1 ORDER BY display_order`
      );

      const menu = [];
      for (let category of categories) {
        const items = await db.all(
          `SELECT * FROM menu_items WHERE category_id = ${category.id} AND is_available = 1`
        );
        menu.push({ category: category.name, items });
      }

      res.send({ ...restaurant, menu });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { getAllRestaurants, getRestaurantById };
