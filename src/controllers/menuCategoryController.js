const { getDb } = require("../config/database");

// POST /api/restaurant/menu/categories
const addMenuCategory = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const { name, displayOrder = 0 } = req.body;
    const db = await getDb();

    if (!name) {
      res.status(400);
      res.send("Category name is required");
      return;
    }

    const result = await db.run(
      `INSERT INTO menu_categories (restaurant_id, name, display_order)
       VALUES (${restaurantId}, '${name}', ${displayOrder})`
    );
    res.send({ categoryId: result.lastID, message: "Category added successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/restaurant/menu/categories
const getMenuCategories = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const db = await getDb();

    const categories = await db.all(
      `SELECT * FROM menu_categories WHERE restaurant_id = ${restaurantId} ORDER BY display_order`
    );
    res.send(categories);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// PUT /api/restaurant/menu/categories/:categoryId
const updateMenuCategory = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const categoryId = req.params.categoryId;
    const { name, displayOrder } = req.body;
    const db = await getDb();

    const category = await db.get(
      `SELECT * FROM menu_categories WHERE id = ${categoryId} AND restaurant_id = ${restaurantId}`
    );

    if (category === undefined) {
      res.status(404);
      res.send("Category not found");
    } else {
      await db.run(
        `UPDATE menu_categories SET 
          name = '${name || category.name}',
          display_order = ${displayOrder !== undefined ? displayOrder : category.display_order}
         WHERE id = ${categoryId}`
      );
      res.send("Category updated successfully");
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// DELETE /api/restaurant/menu/categories/:categoryId
const deleteMenuCategory = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const categoryId = req.params.categoryId;
    const db = await getDb();

    await db.run(
      `DELETE FROM menu_categories WHERE id = ${categoryId} AND restaurant_id = ${restaurantId}`
    );
    res.send("Category deleted successfully");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { addMenuCategory, getMenuCategories, updateMenuCategory, deleteMenuCategory };
