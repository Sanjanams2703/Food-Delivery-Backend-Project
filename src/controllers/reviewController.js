const { getDb } = require("../config/database");

// POST /api/reviews/restaurant
const addReview = async (req, res) => {
  try {
    const { orderId, restaurantRating, foodRating, deliveryRating, comment = "" } = req.body;
    const userId = req.userId;
    const db = await getDb();

    if (!orderId || !restaurantRating || !foodRating || !deliveryRating) {
      res.status(400);
      res.send("orderId, restaurantRating, foodRating and deliveryRating are required");
      return;
    }

    if (restaurantRating < 1 || restaurantRating > 5 || foodRating < 1 || foodRating > 5 || deliveryRating < 1 || deliveryRating > 5) {
      res.status(400);
      res.send("Ratings must be between 1 and 5");
      return;
    }

    const order = await db.get(
      `SELECT * FROM orders WHERE id = ${orderId} AND user_id = ${userId}`
    );

    if (order === undefined) {
      res.status(404);
      res.send("Order not found");
      return;
    }

    if (order.status !== "delivered") {
      res.status(400);
      res.send("You can only review delivered orders");
      return;
    }

    const existingReview = await db.get(
      `SELECT * FROM reviews WHERE order_id = ${orderId}`
    );
    if (existingReview !== undefined) {
      res.status(400);
      res.send("You have already reviewed this order");
      return;
    }

    await db.run(
      `INSERT INTO reviews (order_id, user_id, restaurant_id, restaurant_rating, food_rating, delivery_rating, comment)
       VALUES (${orderId}, ${userId}, ${order.restaurant_id}, ${restaurantRating}, ${foodRating}, ${deliveryRating}, '${comment}')`
    );

    const ratings = await db.get(
      `SELECT AVG(restaurant_rating) as avgRating, COUNT(*) as totalReviews
       FROM reviews WHERE restaurant_id = ${order.restaurant_id}`
    );
    await db.run(
      `UPDATE restaurants SET rating = ${ratings.avgRating}, total_reviews = ${ratings.totalReviews}
       WHERE id = ${order.restaurant_id}`
    );

    res.send("Review added successfully");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/reviews/restaurant/:restaurantId
const getRestaurantReviews = async (req, res) => {
  try {
    const restaurantId = req.params.restaurantId;
    const db = await getDb();

    const reviews = await db.all(
      `SELECT r.*, u.name as user_name
       FROM reviews r
       JOIN users u ON r.user_id = u.id
       WHERE r.restaurant_id = ${restaurantId}
       ORDER BY r.created_at DESC`
    );
    res.send(reviews);
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { addReview, getRestaurantReviews };
