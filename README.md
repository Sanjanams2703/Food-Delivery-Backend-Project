# Food Delivery Backend-Project

A comprehensive food delivery platform backend built with Node.js, Express, and SQLite.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd food-delivery-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:
```env
PORT=3000
JWT_SECRET=your_jwt_secret_key_here
```

4. **Initialize the database**
```bash
npm run init-db
```

5. **Start the server**

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

6. **Verify installation**

Visit `http://localhost:3000/health` to check if the API is running.

---

## Database Design

### Overview
The database uses SQLite with a normalized relational schema supporting users, restaurants, orders, payments, and delivery tracking.

### Entity Relationship Diagram

```
users ──┬─── addresses
        ├─── cart ──── menu_items
        ├─── orders ──┬─── order_items
        │             ├─── payments
        │             └─── order_tracking
        ├─── reviews
        └─── favorites
        
restaurants ──┬─── menu_categories ──── menu_items
              ├─── orders
              └─── reviews
              
delivery_partners ──── orders
promo_codes ──── orders
```

### Core Tables

#### **users**
Stores customer information and authentication credentials.
- `id`: Primary key
- `name`, `email`, `password`, `phone`: User details
- `default_address_id`: Reference to default delivery address
- `is_active`: Account status flag

#### **addresses**
Multiple delivery addresses per user.
- `user_id`: Foreign key to users
- `type`: home/work/other
- `latitude`, `longitude`: For distance calculations
- `is_default`: Default address flag

#### **restaurants**
Restaurant profiles and operational details.
- `cuisine_types`: JSON array of cuisines
- `operating_hours`: JSON object with schedule
- `latitude`, `longitude`: Location for proximity search
- `owner_id`, `password`: Restaurant partner authentication
- `rating`, `total_reviews`: Aggregated review metrics

#### **menu_categories**
Organizes menu items into categories per restaurant.
- `restaurant_id`: Foreign key
- `display_order`: For UI ordering

#### **menu_items**
Individual food items with pricing and availability.
- `restaurant_id`, `category_id`: Foreign keys
- `price`, `is_veg`, `is_available`: Item properties
- `customization_options`: JSON array for add-ons

#### **cart**
Temporary storage for user's current order.
- `user_id`, `restaurant_id`, `item_id`: Composite relationship
- `quantity`, `special_instructions`: Order details
- Unique constraint on (user_id, item_id)

#### **orders**
Complete order records with status tracking.
- `order_id`: Unique order identifier (e.g., ORD123456)
- `subtotal`, `delivery_fee`, `discount_amount`, `tax_amount`, `total_amount`: Pricing breakdown
- `payment_method`: cash/card/upi/wallet
- `payment_status`: pending/paid/failed/refunded
- `status`: placed/confirmed/preparing/out_for_delivery/delivered/cancelled

#### **order_items**
Snapshot of items at order time (prevents price changes).
- `order_id`: Foreign key
- `name`, `price`: Captured at order creation

#### **payments**
Payment transaction records.
- `order_id`: One-to-one with orders
- `transaction_id`: Gateway reference
- `payment_gateway_response`: JSON response data

#### **reviews**
Customer feedback on orders.
- `order_id`: One review per order
- `restaurant_rating`, `food_rating`, `delivery_rating`: Separate ratings (1-5)

#### **favorites**
User's saved restaurants.
- Unique constraint on (user_id, restaurant_id)

#### **promo_codes**
Discount codes with usage tracking.
- `discount_type`: flat/percentage
- `usage_limit`, `used_count`: Usage tracking

#### **delivery_partners**
Delivery personnel information.
- `current_latitude`, `current_longitude`: Real-time location
- `status`: available/busy/offline

#### **order_tracking**
Timeline of order status changes.
- Multiple records per order for status history

### Key Design Decisions

1. **SQLite with WAL mode**: Enables concurrent reads during writes
2. **Foreign key constraints**: Enforced data integrity with CASCADE deletes
3. **JSON fields**: Flexible storage for arrays (cuisine_types, customization_options) and objects (operating_hours)
4. **Snapshot pattern**: order_items stores name/price at order time to preserve historical accuracy
5. **Composite indexes**: Optimized for common queries (location-based search, user orders)
6. **Soft deletes**: is_active flags instead of hard deletes for users/restaurants

---

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
Protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

### **Authentication APIs**

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response**: `{ token, user }`

---

### **Address APIs** 🔒

#### Add Address
```http
POST /api/addresses
Authorization: Bearer <token>

{
  "type": "home",
  "address_line1": "123 Main St",
  "address_line2": "Apt 4B",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "latitude": 19.0760,
  "longitude": 72.8777
}
```

#### Get User Addresses
```http
GET /api/addresses
Authorization: Bearer <token>
```

#### Set Default Address
```http
PUT /api/addresses/:id/set-default
Authorization: Bearer <token>
```

---

### **Restaurant APIs**

#### Get All Restaurants
```http
GET /api/restaurants?latitude=19.0760&longitude=72.8777&radius=5
```
**Query params**: `latitude`, `longitude`, `radius` (km), `cuisine`, `minRating`

#### Get Restaurant Details
```http
GET /api/restaurants/:id
```
**Response**: Restaurant info with menu categories and items

---

### **Cart APIs** 🔒

#### Add to Cart
```http
POST /api/cart/add
Authorization: Bearer <token>

{
  "itemId": 1,
  "restaurantId": 1,
  "quantity": 2,
  "specialInstructions": "Extra spicy"
}
```

#### Get Cart
```http
GET /api/cart
Authorization: Bearer <token>
```

#### Update Cart Item
```http
PUT /api/cart/update/:itemId
Authorization: Bearer <token>

{
  "quantity": 3
}
```

#### Remove Cart Item
```http
DELETE /api/cart/remove/:itemId
Authorization: Bearer <token>
```

#### Clear Cart
```http
DELETE /api/cart/clear
Authorization: Bearer <token>
```

---

### **Order APIs** 🔒

#### Create Order
```http
POST /api/orders/create
Authorization: Bearer <token>

{
  "addressId": 1,
  "paymentMethod": "card",
  "promoCode": "SAVE20"
}
```

#### Get Order History
```http
GET /api/orders
Authorization: Bearer <token>
```

#### Get Order Details
```http
GET /api/orders/:orderId
Authorization: Bearer <token>
```

#### Cancel Order
```http
POST /api/orders/:orderId/cancel
Authorization: Bearer <token>
```

---

### **Payment APIs** 🔒

#### Process Payment
```http
POST /api/payments/process
Authorization: Bearer <token>

{
  "orderId": 1,
  "paymentMethod": "card"
}
```

#### Get Payment Status
```http
GET /api/payments/:orderId
Authorization: Bearer <token>
```

---

### **Review APIs** 🔒

#### Add Review
```http
POST /api/reviews/restaurant
Authorization: Bearer <token>

{
  "orderId": 1,
  "restaurantId": 1,
  "restaurantRating": 5,
  "foodRating": 4,
  "deliveryRating": 5,
  "comment": "Great food!"
}
```

#### Get Restaurant Reviews
```http
GET /api/reviews/restaurant/:restaurantId
```

---

### **Favorites APIs** 🔒

#### Add Favorite
```http
POST /api/favorites
Authorization: Bearer <token>

{
  "restaurantId": 1
}
```

#### Get Favorites
```http
GET /api/favorites
Authorization: Bearer <token>
```

#### Remove Favorite
```http
DELETE /api/favorites/:restaurantId
Authorization: Bearer <token>
```

---

### **Search API**

#### Global Search
```http
GET /api/search?query=pizza&latitude=19.0760&longitude=72.8777
```
**Searches**: Restaurant names, cuisine types, menu items

---

### **Restaurant Partner APIs** 🔒

#### Register Restaurant
```http
POST /api/restaurant/register
Content-Type: application/json

{
  "name": "Pizza Palace",
  "email": "owner@pizzapalace.com",
  "password": "password123",
  "phone": "9876543210",
  "cuisineTypes": ["Italian", "Fast Food"],
  "addressLine": "456 Food St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400002",
  "latitude": 19.0760,
  "longitude": 72.8777,
  "operatingHours": {
    "monday": "09:00-22:00",
    "tuesday": "09:00-22:00"
  }
}
```

#### Login Restaurant
```http
POST /api/restaurant/login

{
  "email": "owner@pizzapalace.com",
  "password": "password123"
}
```

#### Get Restaurant Profile
```http
GET /api/restaurant/profile
Authorization: Bearer <token>
```

#### Update Restaurant Status
```http
PUT /api/restaurant/status
Authorization: Bearer <token>

{
  "isOpen": true
}
```

#### Add Menu Category
```http
POST /api/restaurant/menu/categories
Authorization: Bearer <token>

{
  "name": "Pizzas",
  "displayOrder": 1
}
```

#### Get Menu Categories
```http
GET /api/restaurant/menu/categories
Authorization: Bearer <token>
```

#### Update Menu Category
```http
PUT /api/restaurant/menu/categories/:categoryId
Authorization: Bearer <token>

{
  "name": "Premium Pizzas",
  "displayOrder": 2
}
```

#### Delete Menu Category
```http
DELETE /api/restaurant/menu/categories/:categoryId
Authorization: Bearer <token>
```

#### Add Menu Item
```http
POST /api/restaurant/menu/items
Authorization: Bearer <token>

{
  "categoryId": 1,
  "name": "Margherita Pizza",
  "description": "Classic cheese pizza",
  "price": 299,
  "isVeg": true,
  "isAvailable": true
}
```

#### Get Menu Items
```http
GET /api/restaurant/menu/items
Authorization: Bearer <token>
```

#### Update Menu Item
```http
PUT /api/restaurant/menu/items/:itemId
Authorization: Bearer <token>

{
  "price": 349,
  "isAvailable": false
}
```

#### Delete Menu Item
```http
DELETE /api/restaurant/menu/items/:itemId
Authorization: Bearer <token>
```

#### Get Restaurant Orders
```http
GET /api/restaurant/orders?status=placed
Authorization: Bearer <token>
```

#### Get Order Details
```http
GET /api/restaurant/orders/:orderId
Authorization: Bearer <token>
```

#### Update Order Status
```http
PUT /api/restaurant/orders/:orderId/status
Authorization: Bearer <token>

{
  "status": "confirmed"
}
```

---

## Assumptions Made

### Business Logic
1. **Single restaurant per cart**: Users can only order from one restaurant at a time. Adding items from a different restaurant clears the cart.
2. **Tax calculation**: Fixed at 5% of subtotal (configurable in code).
3. **Delivery fee**: Set per restaurant, not distance-based.
4. **Order cancellation**: Only allowed for orders in 'placed' or 'confirmed' status.
5. **Review eligibility**: Users can only review delivered orders, one review per order.
6. **Promo codes**: Applied at order creation, validated for minimum order amount and expiry.

### Technical Assumptions
1. **Authentication**: JWT tokens with 24-hour expiry.
2. **Password security**: Bcrypt hashing with salt rounds = 10.
3. **Distance calculation**: Haversine formula for proximity search (default radius: 5km).
4. **Concurrent orders**: No limit on simultaneous orders per user.
5. **Payment simulation**: Payment processing is mocked (no real gateway integration).
6. **Real-time updates**: Not implemented (would require WebSockets/SSE).
7. **File uploads**: Image URLs stored as text (no actual file upload handling).
8. **Rate limiting**: Not implemented (recommended for production).

### Data Constraints
1. **Ratings**: Integer scale 1-5 for all rating types.
2. **Order ID format**: Auto-generated as "ORD" + timestamp.
3. **Phone numbers**: Stored as text without validation format.
4. **Coordinates**: Decimal degrees format (latitude: -90 to 90, longitude: -180 to 180).
5. **Currency**: All prices in INR (no currency field).
6. **Timezone**: UTC timestamps for all datetime fields.

### Operational Assumptions
1. **Restaurant availability**: Determined by is_open flag (no automatic schedule checking).
2. **Delivery partner assignment**: Manual (no auto-assignment algorithm).
3. **Inventory management**: Not tracked (items can be marked unavailable manually).
4. **Multi-language support**: Not implemented (English only).
5. **Email notifications**: Not implemented.
6. **SMS notifications**: Not implemented.

---

## Project Structure

```
food-delivery-backend/
├── database/
│   ├── food_delivery.db       # SQLite database file
│   ├── schema.sql              # Database schema
│   └── seeds.sql               # Sample data
├── src/
│   ├── config/
│   │   ├── database.js         # Database connection
│   │   └── initDb.js           # Database initialization
│   ├── controllers/            # Request handlers
│   ├── middleware/             # Auth, validation, error handling
│   ├── models/                 # Data access layer
│   ├── routes/                 # API route definitions
│   ├── utils/                  # Helper functions
│   └── app.js                  # Express app setup
├── .env                        # Environment variables
├── package.json
└── README.md
```

---

## Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite3
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **CORS**: cors
- **Environment**: dotenv

---
