const { getDb } = require("../config/database");

const getAllRestaurants = async (search) => {
  const db = await getDb();
  let query = `SELECT * FROM restaurants WHERE is_active = 1`;
  if (search) {
    query += ` AND name LIKE '%${search}%'`;
  }
  return await db.all(query);
};

const getRestaurantById = async (id) => {
  const db = await getDb();
  return await db.get(`SELECT * FROM restaurants WHERE id = ${id} AND is_active = 1`);
};

const getRestaurantByEmail = async (email) => {
  const db = await getDb();
  return await db.get(`SELECT * FROM restaurants WHERE email = '${email}'`);
};

const getMenuByRestaurant = async (restaurantId) => {
  const db = await getDb();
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
  return menu;
};

module.exports = { getAllRestaurants, getRestaurantById, getRestaurantByEmail, getMenuByRestaurant };
