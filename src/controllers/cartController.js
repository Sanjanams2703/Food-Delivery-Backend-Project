const { getDb } = require("../config/database");

// POST /api/cart/add
const addToCart = async (req, res) => {
  try {
    const { restaurantId, itemId, quantity = 1, specialInstructions = "" } = req.body;
    const userId = req.userId;
    const db = await getDb();

    if (!restaurantId || !itemId) {
      res.status(400);
      res.send("restaurantId and itemId are required");
      return;
    }

    if (quantity < 1) {
      res.status(400);
      res.send("quantity must be at least 1");
      return;
    }

    const item = await db.get(
      `SELECT * FROM menu_items WHERE id = ${itemId} AND is_available = 1`
    );
    if (item === undefined) {
      res.status(404);
      res.send("Item not found or not available");
      return;
    }

    const existingCart = await db.get(
      `SELECT * FROM cart WHERE user_id = ${userId}`
    );
    if (existingCart !== undefined && existingCart.restaurant_id !== restaurantId) {
      res.status(400);
      res.send("Cart already has items from another restaurant. Clear cart first.");
      return;
    }

    const existingItem = await db.get(
      `SELECT * FROM cart WHERE user_id = ${userId} AND item_id = ${itemId}`
    );

    if (existingItem !== undefined) {
      const newQty = existingItem.quantity + quantity;
      await db.run(`UPDATE cart SET quantity = ${newQty} WHERE id = ${existingItem.id}`);
    } else {
      await db.run(
        `INSERT INTO cart (user_id, restaurant_id, item_id, quantity, special_instructions)
         VALUES (${userId}, ${restaurantId}, ${itemId}, ${quantity}, '${specialInstructions}')`
      );
    }

    const cartItems = await db.all(
      `SELECT c.quantity, mi.price FROM cart c 
       JOIN menu_items mi ON c.item_id = mi.id 
       WHERE c.user_id = ${userId}`
    );
    let cartTotal = 0;
    let itemCount = 0;
    for (let cartItem of cartItems) {
      cartTotal += cartItem.price * cartItem.quantity;
      itemCount += cartItem.quantity;
    }

    res.send({ message: "Item added to cart", cartTotal, itemCount });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const userId = req.userId;
    const db = await getDb();

    const items = await db.all(
      `SELECT c.id as cartId, c.quantity, c.special_instructions,
              mi.id as itemId, mi.name, mi.price, mi.is_veg,
              r.id as restaurantId, r.name as restaurantName
       FROM cart c
       JOIN menu_items mi ON c.item_id = mi.id
       JOIN restaurants r ON c.restaurant_id = r.id
       WHERE c.user_id = ${userId}`
    );

    let subtotal = 0;
    for (let item of items) {
      subtotal += item.price * item.quantity;
    }

    res.send({ items, subtotal });
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// PUT /api/cart/update/:itemId
const updateCartItem = async (req, res) => {
  try {
    const userId = req.userId;
    const itemId = req.params.itemId;
    const { quantity } = req.body;
    const db = await getDb();

    if (!quantity || quantity < 1) {
      res.status(400);
      res.send("quantity must be at least 1");
      return;
    }

    await db.run(
      `UPDATE cart SET quantity = ${quantity} WHERE user_id = ${userId} AND item_id = ${itemId}`
    );
    res.send("Cart updated successfully");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// DELETE /api/cart/remove/:itemId
const removeCartItem = async (req, res) => {
  try {
    const userId = req.userId;
    const itemId = req.params.itemId;
    const db = await getDb();

    await db.run(
      `DELETE FROM cart WHERE user_id = ${userId} AND item_id = ${itemId}`
    );
    res.send("Item removed from cart");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// DELETE /api/cart/clear
const clearCart = async (req, res) => {
  try {
    const userId = req.userId;
    const db = await getDb();

    await db.run(`DELETE FROM cart WHERE user_id = ${userId}`);
    res.send("Cart cleared successfully");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { addToCart, getCart, updateCartItem, removeCartItem, clearCart };
