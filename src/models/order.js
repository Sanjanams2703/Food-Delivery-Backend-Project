const { getDb } = require("../config/database");

const getOrdersByUser = async (userId) => {
  const db = await getDb();
  return await db.all(
    `SELECT o.id, o.order_id, o.total_amount, o.status, o.created_at,
            r.name as restaurant_name,
            (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
     FROM orders o
     JOIN restaurants r ON o.restaurant_id = r.id
     WHERE o.user_id = ${userId}
     ORDER BY o.created_at DESC`
  );
};

const getOrderById = async (orderId, userId) => {
  const db = await getDb();
  return await db.get(
    `SELECT o.*, r.name as restaurant_name, r.phone as restaurant_phone
     FROM orders o
     JOIN restaurants r ON o.restaurant_id = r.id
     WHERE o.id = ${orderId} AND o.user_id = ${userId}`
  );
};

const getOrderItems = async (orderId) => {
  const db = await getDb();
  return await db.all(`SELECT * FROM order_items WHERE order_id = ${orderId}`);
};

const getOrderTracking = async (orderId) => {
  const db = await getDb();
  return await db.all(
    `SELECT * FROM order_tracking WHERE order_id = ${orderId} ORDER BY timestamp ASC`
  );
};

module.exports = { getOrdersByUser, getOrderById, getOrderItems, getOrderTracking };
