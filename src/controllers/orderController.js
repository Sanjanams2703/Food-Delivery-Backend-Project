const { getDb } = require("../config/database");

// POST /api/orders/create
const createOrder = async (req, res) => {
  try {
    const { addressId, paymentMethod, specialInstructions = "" } = req.body;
    const userId = req.userId;
    const db = await getDb();

    if (!addressId || !paymentMethod) {
      res.status(400);
      res.send("addressId and paymentMethod are required");
      return;
    }

    const validPaymentMethods = ["cash", "card", "upi", "wallet"];
    if (!validPaymentMethods.includes(paymentMethod)) {
      res.status(400);
      res.send("paymentMethod must be cash, card, upi or wallet");
      return;
    }

    const cartItems = await db.all(
      `SELECT c.*, mi.price, mi.name as item_name, mi.restaurant_id
       FROM cart c
       JOIN menu_items mi ON c.item_id = mi.id
       WHERE c.user_id = ${userId}`
    );

    if (cartItems.length === 0) {
      res.status(400);
      res.send("Cart is empty");
      return;
    }

    const address = await db.get(
      `SELECT * FROM addresses WHERE id = ${addressId} AND user_id = ${userId}`
    );
    if (address === undefined) {
      res.status(404);
      res.send("Address not found");
      return;
    }

    const restaurantId = cartItems[0].restaurant_id;
    const restaurant = await db.get(
      `SELECT * FROM restaurants WHERE id = ${restaurantId}`
    );

    let subtotal = 0;
    for (let item of cartItems) {
      subtotal += item.price * item.quantity;
    }
    const deliveryFee = restaurant.delivery_fee;
    const totalAmount = subtotal + deliveryFee;
    const orderId = `ORD${Date.now()}`;

    const result = await db.run(
      `INSERT INTO orders (order_id, user_id, restaurant_id, address_id, subtotal, delivery_fee, total_amount, payment_method, status, special_instructions, estimated_delivery_time)
       VALUES ('${orderId}', ${userId}, ${restaurantId}, ${addressId}, ${subtotal}, ${deliveryFee}, ${totalAmount}, '${paymentMethod}', 'placed', '${specialInstructions}', ${restaurant.avg_preparation_time + 10})`
    );
    const orderDbId = result.lastID;

    for (let item of cartItems) {
      await db.run(
        `INSERT INTO order_items (order_id, item_id, name, price, quantity)
         VALUES (${orderDbId}, ${item.item_id}, '${item.item_name}', ${item.price}, ${item.quantity})`
      );
    }

    await db.run(
      `INSERT INTO order_tracking (order_id, status, description)
       VALUES (${orderDbId}, 'placed', 'Order has been placed')`
    );

    await db.run(`DELETE FROM cart WHERE user_id = ${userId}`);

    res.send({
      orderId,
      totalAmount,
      estimatedDeliveryTime: `${restaurant.avg_preparation_time + 10} minutes`,
      status: "placed",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/orders
const getOrderHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const db = await getDb();

    const orders = await db.all(
      `SELECT o.id, o.order_id, o.total_amount, o.status, o.created_at,
              r.name as restaurant_name,
              (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
       FROM orders o
       JOIN restaurants r ON o.restaurant_id = r.id
       WHERE o.user_id = ${userId}
       ORDER BY o.created_at DESC`
    );

    res.send(orders);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/orders/:orderId
const getOrderById = async (req, res) => {
  try {
    const userId = req.userId;
    const orderId = req.params.orderId;
    const db = await getDb();

    const order = await db.get(
      `SELECT o.*, r.name as restaurant_name, r.phone as restaurant_phone
       FROM orders o
       JOIN restaurants r ON o.restaurant_id = r.id
       WHERE o.id = ${orderId} AND o.user_id = ${userId}`
    );

    if (order === undefined) {
      res.status(404);
      res.send("Order not found");
    } else {
      const items = await db.all(
        `SELECT * FROM order_items WHERE order_id = ${orderId}`
      );
      const tracking = await db.all(
        `SELECT * FROM order_tracking WHERE order_id = ${orderId} ORDER BY timestamp ASC`
      );
      res.send({ ...order, items, tracking });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// POST /api/orders/:orderId/cancel
const cancelOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const orderId = req.params.orderId;
    const db = await getDb();

    const order = await db.get(
      `SELECT * FROM orders WHERE id = ${orderId} AND user_id = ${userId}`
    );

    if (order === undefined) {
      res.status(404);
      res.send("Order not found");
    } else if (order.status === "delivered") {
      res.status(400);
      res.send("Cannot cancel a delivered order");
    } else if (order.status === "cancelled") {
      res.status(400);
      res.send("Order is already cancelled");
    } else {
      await db.run(`UPDATE orders SET status = 'cancelled' WHERE id = ${orderId}`);
      await db.run(
        `INSERT INTO order_tracking (order_id, status, description)
         VALUES (${orderId}, 'cancelled', 'Order has been cancelled')`
      );
      res.send("Order cancelled successfully");
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { createOrder, getOrderHistory, getOrderById, cancelOrder };
