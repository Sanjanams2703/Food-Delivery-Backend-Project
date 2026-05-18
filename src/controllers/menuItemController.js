const { getDb } = require("../config/database");

// POST /api/restaurant/menu/items
const addMenuItem = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const { categoryId, name, price, description = "", isVeg = 1 } = req.body;
    const db = await getDb();

    if (!categoryId || !name || !price) {
      res.status(400);
      res.send("categoryId, name and price are required");
      return;
    }

    if (price < 0) {
      res.status(400);
      res.send("price must be a positive number");
      return;
    }

    const result = await db.run(
      `INSERT INTO menu_items (restaurant_id, category_id, name, description, price, is_veg)
       VALUES (${restaurantId}, ${categoryId}, '${name}', '${description}', ${price}, ${isVeg ? 1 : 0})`
    );
    res.send({ itemId: result.lastID, message: "Menu item added successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/restaurant/menu/items
const getMenuItems = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const db = await getDb();

    const items = await db.all(
      `SELECT mi.*, mc.name as category_name
       FROM menu_items mi
       JOIN menu_categories mc ON mi.category_id = mc.id
       WHERE mi.restaurant_id = ${restaurantId}
       ORDER BY mc.display_order`
    );
    res.send(items);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// PUT /api/restaurant/menu/items/:itemId
const updateMenuItem = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const itemId = req.params.itemId;
    const { name, price, description, isVeg, isAvailable } = req.body;
    const db = await getDb();

    const item = await db.get(
      `SELECT * FROM menu_items WHERE id = ${itemId} AND restaurant_id = ${restaurantId}`
    );

    if (item === undefined) {
      res.status(404);
      res.send("Menu item not found");
    } else {
      await db.run(
        `UPDATE menu_items SET 
          name = '${name || item.name}',
          price = ${price || item.price},
          description = '${description || item.description}',
          is_veg = ${isVeg !== undefined ? (isVeg ? 1 : 0) : item.is_veg},
          is_available = ${isAvailable !== undefined ? (isAvailable ? 1 : 0) : item.is_available}
         WHERE id = ${itemId}`
      );
      res.send("Menu item updated successfully");
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// DELETE /api/restaurant/menu/items/:itemId
const deleteMenuItem = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const itemId = req.params.itemId;
    const db = await getDb();

    await db.run(
      `DELETE FROM menu_items WHERE id = ${itemId} AND restaurant_id = ${restaurantId}`
    );
    res.send("Menu item deleted successfully");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { addMenuItem, getMenuItems, updateMenuItem, deleteMenuItem };
