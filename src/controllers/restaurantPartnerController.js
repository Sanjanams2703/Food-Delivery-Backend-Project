const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("../config/database");

// POST /api/restaurant/register
const registerRestaurant = async (req, res) => {
  try {
    const { name, email, password, phone, cuisineTypes, addressLine, city, state, pincode, latitude, longitude } = req.body;
    const db = await getDb();

    if (!name || !email || !password || !phone || !addressLine || !city || !state || !pincode || !latitude || !longitude) {
      res.status(400);
      res.send("All fields are required");
      return;
    }

    const existing = await db.get(
      `SELECT * FROM restaurants WHERE email = '${email}'`
    );

    if (existing !== undefined) {
      res.status(400);
      res.send("Restaurant already exists with this email");
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.run(
        `INSERT INTO restaurants (name, email, password, phone, cuisine_types, address_line, city, state, pincode, latitude, longitude, operating_hours, min_order_amount, delivery_fee, avg_preparation_time)
         VALUES ('${name}', '${email}', '${hashedPassword}', '${phone}', '${JSON.stringify(cuisineTypes || [])}', '${addressLine}', '${city}', '${state}', '${pincode}', ${latitude}, ${longitude}, '{}', 0, 30, 30)`
      );
      const restaurantId = result.lastID;
      const jwtToken = jwt.sign({ userId: restaurantId, email, role: "restaurant" }, process.env.JWT_SECRET);
      res.send({ restaurantId, name, email, token: jwtToken });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// POST /api/restaurant/login
const loginRestaurant = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = await getDb();

    if (!email || !password) {
      res.status(400);
      res.send("Email and password are required");
      return;
    }

    const restaurant = await db.get(
      `SELECT * FROM restaurants WHERE email = '${email}'`
    );

    if (restaurant === undefined) {
      res.status(400);
      res.send("Invalid email or password");
    } else {
      const isPasswordMatched = await bcrypt.compare(password, restaurant.password);
      if (isPasswordMatched === true) {
        const jwtToken = jwt.sign({ userId: restaurant.id, email, role: "restaurant" }, process.env.JWT_SECRET);
        res.send({ restaurantId: restaurant.id, name: restaurant.name, email, token: jwtToken });
      } else {
        res.status(400);
        res.send("Invalid email or password");
      }
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// GET /api/restaurant/profile
const getProfile = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const db = await getDb();

    const restaurant = await db.get(
      `SELECT id, name, email, phone, cuisine_types, address_line, city, rating, is_open FROM restaurants WHERE id = ${restaurantId}`
    );

    if (restaurant === undefined) {
      res.status(404);
      res.send("Restaurant not found");
    } else {
      res.send(restaurant);
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// PUT /api/restaurant/status
const updateStatus = async (req, res) => {
  try {
    const restaurantId = req.userId;
    const { isOpen } = req.body;
    const db = await getDb();

    if (isOpen === undefined) {
      res.status(400);
      res.send("isOpen is required");
      return;
    }

    await db.run(
      `UPDATE restaurants SET is_open = ${isOpen ? 1 : 0} WHERE id = ${restaurantId}`
    );
    res.send(isOpen ? "Restaurant is now open" : "Restaurant is now closed");
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

module.exports = { registerRestaurant, loginRestaurant, getProfile, updateStatus };
