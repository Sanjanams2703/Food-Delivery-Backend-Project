const { getDb } = require("../config/database");

// POST /api/payments/process
const processPayment = async (req, res) => {
  try {
    const { orderId, paymentMethod } = req.body;
    const db = await getDb();

    if (!orderId || !paymentMethod) {
      res.status(400);
      res.send("orderId and paymentMethod are required");
      return;
    }

    const validPaymentMethods = ["cash", "card", "upi", "wallet"];
    if (!validPaymentMethods.includes(paymentMethod)) {
      res.status(400);
      res.send("paymentMethod must be cash, card, upi or wallet");
      return;
    }

    const order = await db.get(`SELECT * FROM orders WHERE id = ${orderId}`);

    if (order === undefined) {
      res.status(404);
      res.send("Order not found");
    } else if (order.payment_status === "paid") {
      res.status(400);
      res.send("Payment already done for this order");
    } else {
      const transactionId = `TXN${Date.now()}`;

      await db.run(
        `INSERT INTO payments (order_id, transaction_id, payment_method, amount, status)
         VALUES (${orderId}, '${transactionId}', '${paymentMethod}', ${order.total_amount}, 'success')`
      );

      await db.run(
        `UPDATE orders SET payment_status = 'paid' WHERE id = ${orderId}`
      );

      res.send({
        transactionId,
        amount: order.total_amount,
        status: "success",
        message: "Payment successful",
      });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/payments/:orderId
const getPaymentStatus = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const db = await getDb();

    const payment = await db.get(
      `SELECT * FROM payments WHERE order_id = ${orderId}`
    );

    if (payment === undefined) {
      res.status(404);
      res.send("Payment not found");
    } else {
      res.send(payment);
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { processPayment, getPaymentStatus };
