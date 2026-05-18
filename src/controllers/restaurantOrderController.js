const { getDb } = require("../config/database");

// GET /api/restaurant/orders
const getOrders = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const db = await getDb();

    const orders = await db.all(
      `SELECT o.id, o.order_id, o.total_amount, o.status, o.payment_method, o.created_at,
              u.name as customer_name, u.phone as customer_phone
       FROM orders o
       JOIN users u ON o.user_id = u.id
       WHERE o.restaurant_id = ${restaurantId}
       ORDER BY o.created_at DESC`
    );
    res.send(orders);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/restaurant/orders/:orderId
const getOrderDetails = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const orderId = req.params.orderId;
    const db = await getDb();

    const order = await db.get(
      `SELECT o.*, u.name as customer_name, u.phone as customer_phone
       FROM orders o
       JOIN users u ON o.user_id = u.id
       WHERE o.id = ${orderId} AND o.restaurant_id = ${restaurantId}`
    );

    if (order === undefined) {
      res.status(404);
      res.send("Order not found");
    } else {
      const items = await db.all(
        `SELECT * FROM order_items WHERE order_id = ${orderId}`
      );
      res.send({ ...order, items });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// PUT /api/restaurant/orders/:orderId/status
const updateOrderStatus = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const orderId = req.params.orderId;
    const { status } = req.body;
    const db = await getDb();

    if (!status) {
      res.status(400);
      res.send("status is required");
      return;
    }

    const validStatuses = ["confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];
    if (!validStatuses.includes(status)) {
      res.status(400);
      res.send("status must be confirmed, preparing, out_for_delivery, delivered or cancelled");
      return;
    }

    const order = await db.get(
      `SELECT * FROM orders WHERE id = ${orderId} AND restaurant_id = ${restaurantId}`
    );

    if (order === undefined) {
      res.status(404);
      res.send("Order not found");
    } else {
      await db.run(`UPDATE orders SET status = '${status}' WHERE id = ${orderId}`);
      await db.run(
        `INSERT INTO order_tracking (order_id, status, description)
         VALUES (${orderId}, '${status}', 'Status updated to ${status}')`
      );
      res.send(`Order status updated to ${status}`);
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { getOrders, getOrderDetails, updateOrderStatus };
