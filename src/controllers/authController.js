const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("../config/database");

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const db = await getDb();

    if (!name || !email || !password || !phone) {
      res.status(400);
      res.send("Name, email, password and phone are required");
      return;
    }

    const existingUser = await db.get(
      `SELECT * FROM users WHERE email = ?`,
      [email]
    );

    if (existingUser !== undefined) {
      res.status(400);
      res.send("User already exists with this email");
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.run(
        `INSERT INTO users (name, email, password, phone) 
         VALUES (?, ?, ?, ?)`,
        [name, email, hashedPassword, phone]
      );
      const userId = result.lastID;
      
      if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not configured');
      }
      
      const jwtToken = jwt.sign({ userId, email }, process.env.JWT_SECRET);
      res.send({ userId, name, email, token: jwtToken });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500);
    res.send("Internal Server Error");
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = await getDb();

    if (!email || !password) {
      res.status(400);
      res.send("Email and password are required");
      return;
    }

    const dbUser = await db.get(
      `SELECT * FROM users WHERE email = ?`,
      [email]
    );

    if (dbUser === undefined) {
      res.status(400);
      res.send("Invalid email or password");
    } else {
      const isPasswordMatched = await bcrypt.compare(password, dbUser.password);
      if (isPasswordMatched === true) {
        if (!process.env.JWT_SECRET) {
          throw new Error('JWT_SECRET is not configured');
        }
        
        const jwtToken = jwt.sign(
          { userId: dbUser.id, email: dbUser.email },
          process.env.JWT_SECRET
        );
        res.send({
          userId: dbUser.id,
          name: dbUser.name,
          email: dbUser.email,
          token: jwtToken,
        });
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

module.exports = { register, login };
