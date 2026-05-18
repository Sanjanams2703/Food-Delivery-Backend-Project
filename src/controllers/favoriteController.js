const { getDb } = require("../config/database");

// POST /api/favorites
const addFavorite = async (req, res) => {
  try {
    const userId = req.userId;
    const { restaurantId } = req.body;
    const db = await getDb();

    if (!restaurantId) {
      res.status(400);
      res.send("restaurantId is required");
      return;
    }

    const existing = await db.get(
      `SELECT * FROM favorites WHERE user_id = ${userId} AND restaurant_id = ${restaurantId}`
    );

    if (existing !== undefined) {
      res.status(400);
      res.send("Restaurant already in favorites");
    } else {
      await db.run(
        `INSERT INTO favorites (user_id, restaurant_id) VALUES (${userId}, ${restaurantId})`
      );
      res.send("Restaurant added to favorites");
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// DELETE /api/favorites/:restaurantId
const removeFavorite = async (req, res) => {
  try {
    const userId = req.userId;
    const restaurantId = req.params.restaurantId;
    const db = await getDb();

    await db.run(
      `DELETE FROM favorites WHERE user_id = ${userId} AND restaurant_id = ${restaurantId}`
    );
    res.send("Restaurant removed from favorites");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/favorites
const getFavorites = async (req, res) => {
  try {
    const userId = req.userId;
    const db = await getDb();

    const favorites = await db.all(
      `SELECT r.id, r.name, r.cuisine_types, r.rating, r.delivery_fee, r.is_open
       FROM favorites f
       JOIN restaurants r ON f.restaurant_id = r.id
       WHERE f.user_id = ${userId}`
    );
    res.send(favorites);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { addFavorite, removeFavorite, getFavorites };
