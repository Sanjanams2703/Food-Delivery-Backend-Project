const { getDb } = require("../config/database");

const getCartByUser = async (userId) => {
  const db = await getDb();
  return await db.all(
    `SELECT c.id as cartId, c.quantity, c.special_instructions,
            mi.id as itemId, mi.name, mi.price, mi.is_veg,
            r.id as restaurantId, r.name as restaurantName
     FROM cart c
     JOIN menu_items mi ON c.item_id = mi.id
     JOIN restaurants r ON c.restaurant_id = r.id
     WHERE c.user_id = ${userId}`
  );
};

const getCartItem = async (userId, itemId) => {
  const db = await getDb();
  return await db.get(
    `SELECT * FROM cart WHERE user_id = ${userId} AND item_id = ${itemId}`
  );
};

const getFirstCartItem = async (userId) => {
  const db = await getDb();
  return await db.get(`SELECT * FROM cart WHERE user_id = ${userId}`);
};

const clearCartByUser = async (userId) => {
  const db = await getDb();
  await db.run(`DELETE FROM cart WHERE user_id = ${userId}`);
};

module.exports = { getCartByUser, getCartItem, getFirstCartItem, clearCartByUser };
