-- ============================================================
-- FOOD DELIVERY PLATFORM - SEED DATA
-- ============================================================

-- ------------------------------------------------------------
-- SAMPLE USERS (password: password123)
-- ------------------------------------------------------------
INSERT INTO users (name, email, password, phone) VALUES
('John Doe', 'john@example.com', '$2a$10$rZ5qH8qVqH8qVqH8qVqH8uO5qH8qVqH8qVqH8qVqH8qVqH8qVqH8q', '+919876543210'),
('Jane Smith', 'jane@example.com', '$2a$10$rZ5qH8qVqH8qVqH8qVqH8uO5qH8qVqH8qVqH8qVqH8qVqH8qVqH8q', '+919876543211'),
('Mike Johnson', 'mike@example.com', '$2a$10$rZ5qH8qVqH8qVqH8qVqH8uO5qH8qVqH8qVqH8qVqH8qVqH8qVqH8q', '+919876543212'),
('Sarah Williams', 'sarah@example.com', '$2a$10$rZ5qH8qVqH8qVqH8qVqH8uO5qH8qVqH8qVqH8qVqH8qVqH8qVqH8q', '+919876543213');

-- ------------------------------------------------------------
-- SAMPLE ADDRESSES
-- ------------------------------------------------------------
INSERT INTO addresses (user_id, type, address_line1, address_line2, city, state, pincode, latitude, longitude, is_default) VALUES
(1, 'home', '123 Main Street', 'Apt 4B', 'Mumbai', 'Maharashtra', '400001', 19.0760, 72.8777, 1),
(1, 'work', '456 Business Park', 'Floor 5', 'Mumbai', 'Maharashtra', '400051', 19.1136, 72.8697, 0),
(2, 'home', '789 Park Avenue', '', 'Mumbai', 'Maharashtra', '400002', 19.0896, 72.8656, 1),
(3, 'home', '321 Lake View', 'Building A', 'Mumbai', 'Maharashtra', '400003', 19.0544, 72.8320, 1);

-- ------------------------------------------------------------
-- DELIVERY PARTNERS
-- ------------------------------------------------------------
INSERT INTO delivery_partners (name, phone, email, vehicle_type, vehicle_number, current_latitude, current_longitude, status, rating) VALUES
('Raj Kumar', '+919876543220', 'raj@delivery.com', 'bike', 'MH01AB1234', 19.0760, 72.8777, 'available', 4.8),
('Amit Sharma', '+919876543221', 'amit@delivery.com', 'bike', 'MH01AB1235', 19.1136, 72.8697, 'available', 4.6),
('Vijay Singh', '+919876543222', 'vijay@delivery.com', 'bike', 'MH01AB1236', 19.0896, 72.8656, 'available', 4.9),
('Rahul Verma', '+919876543223', 'rahul@delivery.com', 'scooter', 'MH01AB1237', 19.0544, 72.8320, 'available', 4.7),
('Suresh Patel', '+919876543224', 'suresh@delivery.com', 'bike', 'MH01AB1238', 19.0760, 72.8777, 'busy', 4.5);

-- ------------------------------------------------------------
-- PROMO CODES
-- ------------------------------------------------------------
INSERT INTO promo_codes (code, description, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, valid_from, valid_until) VALUES
('FIRST50', 'First order discount', 'flat', 50, 200, NULL, NULL, '2024-01-01', '2024-12-31'),
('SAVE20', '20% off on orders above 500', 'percentage', 20, 500, 100, NULL, '2024-01-01', '2024-12-31'),
('FLAT100', 'Flat 100 off', 'flat', 100, 300, NULL, 1000, '2024-01-01', '2024-12-31'),
('WEEKEND30', 'Weekend special 30% off', 'percentage', 30, 400, 150, NULL, '2024-01-01', '2024-12-31');

-- ------------------------------------------------------------
-- RESTAURANTS (20+ restaurants with different cuisines)
-- ------------------------------------------------------------
INSERT INTO restaurants (name, description, cuisine_types, address_line, city, state, pincode, latitude, longitude, phone, operating_hours, min_order_amount, delivery_fee, avg_preparation_time, is_open, rating, total_reviews, image_url) VALUES
('Pizza Paradise', 'Best pizzas in town with authentic Italian taste', '["Italian","Fast Food"]', '123 Food Street, Andheri', 'Mumbai', 'Maharashtra', '400053', 19.1136, 72.8697, '+912212345001', '{"monday":"11:00-23:00","tuesday":"11:00-23:00","wednesday":"11:00-23:00","thursday":"11:00-23:00","friday":"11:00-23:59","saturday":"11:00-23:59","sunday":"11:00-23:00"}', 200, 40, 30, 1, 4.2, 1250, 'https://example.com/pizza.jpg'),

('Burger King Express', 'Flame-grilled burgers and more', '["American","Fast Food","Burgers"]', '456 Mall Road, Bandra', 'Mumbai', 'Maharashtra', '400050', 19.0596, 72.8295, '+912212345002', '{"monday":"10:00-23:00","tuesday":"10:00-23:00","wednesday":"10:00-23:00","thursday":"10:00-23:00","friday":"10:00-00:00","saturday":"10:00-00:00","sunday":"10:00-23:00"}', 150, 30, 25, 1, 4.0, 980, 'https://example.com/burger.jpg'),

('Spice Garden', 'Authentic North Indian cuisine', '["North Indian","Mughlai","Tandoor"]', '789 Spice Lane, Powai', 'Mumbai', 'Maharashtra', '400076', 19.1197, 72.9078, '+912212345003', '{"monday":"12:00-23:00","tuesday":"12:00-23:00","wednesday":"12:00-23:00","thursday":"12:00-23:00","friday":"12:00-23:30","saturday":"12:00-23:30","sunday":"12:00-23:00"}', 250, 50, 35, 1, 4.5, 2100, 'https://example.com/indian.jpg'),

('Dragon Wok', 'Chinese and Asian fusion', '["Chinese","Asian","Thai"]', '321 Dragon Street, Colaba', 'Mumbai', 'Maharashtra', '400005', 18.9067, 72.8147, '+912212345004', '{"monday":"11:30-22:30","tuesday":"11:30-22:30","wednesday":"11:30-22:30","thursday":"11:30-22:30","friday":"11:30-23:00","saturday":"11:30-23:00","sunday":"11:30-22:30"}', 200, 45, 30, 1, 4.3, 1560, 'https://example.com/chinese.jpg'),

('South Spice', 'Traditional South Indian delicacies', '["South Indian","Dosa","Idli"]', '654 Temple Road, Matunga', 'Mumbai', 'Maharashtra', '400019', 19.0270, 72.8570, '+912212345005', '{"monday":"07:00-22:00","tuesday":"07:00-22:00","wednesday":"07:00-22:00","thursday":"07:00-22:00","friday":"07:00-22:00","saturday":"07:00-22:00","sunday":"07:00-22:00"}', 100, 25, 20, 1, 4.6, 3200, 'https://example.com/southindian.jpg'),

('Biryani House', 'Hyderabadi biryani specialists', '["Biryani","Hyderabadi","Mughlai"]', '987 Biryani Street, Kurla', 'Mumbai', 'Maharashtra', '400070', 19.0688, 72.8790, '+912212345006', '{"monday":"12:00-23:00","tuesday":"12:00-23:00","wednesday":"12:00-23:00","thursday":"12:00-23:00","friday":"12:00-23:30","saturday":"12:00-23:30","sunday":"12:00-23:00"}', 180, 35, 40, 1, 4.4, 1890, 'https://example.com/biryani.jpg'),

('Sushi Station', 'Fresh Japanese sushi and sashimi', '["Japanese","Sushi","Asian"]', '147 Marine Drive', 'Mumbai', 'Maharashtra', '400020', 18.9432, 72.8236, '+912212345007', '{"monday":"12:00-22:30","tuesday":"12:00-22:30","wednesday":"12:00-22:30","thursday":"12:00-22:30","friday":"12:00-23:00","saturday":"12:00-23:00","sunday":"12:00-22:30"}', 400, 60, 35, 1, 4.7, 890, 'https://example.com/sushi.jpg'),

('Taco Fiesta', 'Mexican street food', '["Mexican","Fast Food","Tex-Mex"]', '258 Beach Road, Juhu', 'Mumbai', 'Maharashtra', '400049', 19.1075, 72.8263, '+912212345008', '{"monday":"11:00-23:00","tuesday":"11:00-23:00","wednesday":"11:00-23:00","thursday":"11:00-23:00","friday":"11:00-00:00","saturday":"11:00-00:00","sunday":"11:00-23:00"}', 180, 40, 25, 1, 4.1, 670, 'https://example.com/mexican.jpg'),

('Pasta Palace', 'Italian pasta and continental', '["Italian","Continental","Pasta"]', '369 Pasta Lane, Bandra', 'Mumbai', 'Maharashtra', '400051', 19.0544, 72.8320, '+912212345009', '{"monday":"11:30-23:00","tuesday":"11:30-23:00","wednesday":"11:30-23:00","thursday":"11:30-23:00","friday":"11:30-23:30","saturday":"11:30-23:30","sunday":"11:30-23:00"}', 220, 45, 30, 1, 4.3, 1120, 'https://example.com/pasta.jpg'),

('Healthy Bowl', 'Salads, smoothies and healthy meals', '["Healthy","Salads","Continental"]', '741 Health Street, Powai', 'Mumbai', 'Maharashtra', '400076', 19.1258, 72.9101, '+912212345010', '{"monday":"08:00-22:00","tuesday":"08:00-22:00","wednesday":"08:00-22:00","thursday":"08:00-22:00","friday":"08:00-22:00","saturday":"08:00-22:00","sunday":"08:00-22:00"}', 150, 30, 20, 1, 4.5, 780, 'https://example.com/healthy.jpg'),

('BBQ Nation', 'Unlimited BBQ and grills', '["BBQ","North Indian","Continental"]', '852 Grill Avenue, Andheri', 'Mumbai', 'Maharashtra', '400053', 19.1197, 72.8464, '+912212345011', '{"monday":"12:00-23:00","tuesday":"12:00-23:00","wednesday":"12:00-23:00","thursday":"12:00-23:00","friday":"12:00-23:30","saturday":"12:00-23:30","sunday":"12:00-23:00"}', 500, 0, 45, 1, 4.4, 2340, 'https://example.com/bbq.jpg'),

('Cafe Mocha', 'Coffee, desserts and light bites', '["Cafe","Desserts","Continental"]', '963 Coffee Street, Colaba', 'Mumbai', 'Maharashtra', '400001', 18.9220, 72.8347, '+912212345012', '{"monday":"09:00-23:00","tuesday":"09:00-23:00","wednesday":"09:00-23:00","thursday":"09:00-23:00","friday":"09:00-00:00","saturday":"09:00-00:00","sunday":"09:00-23:00"}', 120, 25, 15, 1, 4.2, 1450, 'https://example.com/cafe.jpg'),

('Kebab Corner', 'Authentic kebabs and rolls', '["Mughlai","Kebabs","North Indian"]', '159 Kebab Road, Bandra', 'Mumbai', 'Maharashtra', '400050', 19.0625, 72.8364, '+912212345013', '{"monday":"12:00-23:30","tuesday":"12:00-23:30","wednesday":"12:00-23:30","thursday":"12:00-23:30","friday":"12:00-00:00","saturday":"12:00-00:00","sunday":"12:00-23:30"}', 150, 30, 25, 1, 4.3, 1670, 'https://example.com/kebab.jpg'),

('Dosa Delight', 'Crispy dosas and South Indian breakfast', '["South Indian","Dosa","Breakfast"]', '357 Dosa Street, Dadar', 'Mumbai', 'Maharashtra', '400014', 19.0183, 72.8478, '+912212345014', '{"monday":"07:00-22:00","tuesday":"07:00-22:00","wednesday":"07:00-22:00","thursday":"07:00-22:00","friday":"07:00-22:00","saturday":"07:00-22:00","sunday":"07:00-22:00"}', 80, 20, 20, 1, 4.5, 2890, 'https://example.com/dosa.jpg'),

('Thai Orchid', 'Authentic Thai cuisine', '["Thai","Asian","Seafood"]', '486 Thai Lane, Worli', 'Mumbai', 'Maharashtra', '400018', 19.0176, 72.8190, '+912212345015', '{"monday":"12:00-23:00","tuesday":"12:00-23:00","wednesday":"12:00-23:00","thursday":"12:00-23:00","friday":"12:00-23:30","saturday":"12:00-23:30","sunday":"12:00-23:00"}', 300, 50, 35, 1, 4.6, 1230, 'https://example.com/thai.jpg'),

('Sandwich Hub', 'Grilled sandwiches and wraps', '["Fast Food","Sandwiches","Continental"]', '597 Sandwich Street, Churchgate', 'Mumbai', 'Maharashtra', '400020', 18.9322, 72.8264, '+912212345016', '{"monday":"10:00-22:00","tuesday":"10:00-22:00","wednesday":"10:00-22:00","thursday":"10:00-22:00","friday":"10:00-22:30","saturday":"10:00-22:30","sunday":"10:00-22:00"}', 100, 25, 15, 1, 4.0, 890, 'https://example.com/sandwich.jpg'),

('Punjabi Dhaba', 'Authentic Punjabi food', '["Punjabi","North Indian","Tandoor"]', '628 Dhaba Road, Goregaon', 'Mumbai', 'Maharashtra', '400063', 19.1663, 72.8526, '+912212345017', '{"monday":"11:00-23:00","tuesday":"11:00-23:00","wednesday":"11:00-23:00","thursday":"11:00-23:00","friday":"11:00-23:30","saturday":"11:00-23:30","sunday":"11:00-23:00"}', 180, 35, 30, 1, 4.4, 1980, 'https://example.com/punjabi.jpg'),

('Ice Cream Factory', 'Artisan ice creams and desserts', '["Desserts","Ice Cream","Cafe"]', '739 Sweet Street, Juhu', 'Mumbai', 'Maharashtra', '400049', 19.0990, 72.8295, '+912212345018', '{"monday":"11:00-23:00","tuesday":"11:00-23:00","wednesday":"11:00-23:00","thursday":"11:00-23:00","friday":"11:00-00:00","saturday":"11:00-00:00","sunday":"11:00-23:00"}', 80, 20, 10, 1, 4.6, 2340, 'https://example.com/icecream.jpg'),

('Noodle Bar', 'Asian noodles and soups', '["Chinese","Asian","Noodles"]', '840 Noodle Lane, Lower Parel', 'Mumbai', 'Maharashtra', '400013', 18.9984, 72.8301, '+912212345019', '{"monday":"11:30-22:30","tuesday":"11:30-22:30","wednesday":"11:30-22:30","thursday":"11:30-22:30","friday":"11:30-23:00","saturday":"11:30-23:00","sunday":"11:30-22:30"}', 150, 30, 25, 1, 4.2, 1120, 'https://example.com/noodles.jpg'),

('Vegan Kitchen', 'Plant-based meals', '["Vegan","Healthy","Continental"]', '951 Green Street, Bandra', 'Mumbai', 'Maharashtra', '400050', 19.0653, 72.8321, '+912212345020', '{"monday":"10:00-22:00","tuesday":"10:00-22:00","wednesday":"10:00-22:00","thursday":"10:00-22:00","friday":"10:00-22:00","saturday":"10:00-22:00","sunday":"10:00-22:00"}', 180, 35, 25, 1, 4.5, 670, 'https://example.com/vegan.jpg'),

('Seafood Shack', 'Fresh seafood and coastal cuisine', '["Seafood","Coastal","Indian"]', '162 Beach Road, Versova', 'Mumbai', 'Maharashtra', '400061', 19.1310, 72.8142, '+912212345021', '{"monday":"12:00-23:00","tuesday":"12:00-23:00","wednesday":"12:00-23:00","thursday":"12:00-23:00","friday":"12:00-23:30","saturday":"12:00-23:30","sunday":"12:00-23:00"}', 300, 50, 40, 1, 4.3, 1450, 'https://example.com/seafood.jpg'),

('Breakfast Club', 'All-day breakfast specialists', '["Breakfast","Continental","American"]', '273 Morning Street, Khar', 'Mumbai', 'Maharashtra', '400052', 19.0728, 72.8345, '+912212345022', '{"monday":"07:00-16:00","tuesday":"07:00-16:00","wednesday":"07:00-16:00","thursday":"07:00-16:00","friday":"07:00-16:00","saturday":"07:00-16:00","sunday":"07:00-16:00"}', 120, 25, 20, 1, 4.4, 980, 'https://example.com/breakfast.jpg');

-- Continue with menu categories and items in next part...

-- ------------------------------------------------------------
-- MENU CATEGORIES
-- ------------------------------------------------------------
INSERT INTO menu_categories (restaurant_id, name, display_order) VALUES
-- Pizza Paradise (id=1)
(1, 'Pizzas', 1), (1, 'Pasta', 2), (1, 'Starters', 3), (1, 'Beverages', 4), (1, 'Desserts', 5),
-- Burger King Express (id=2)
(2, 'Burgers', 1), (2, 'Sides', 2), (2, 'Wraps', 3), (2, 'Beverages', 4), (2, 'Desserts', 5),
-- Spice Garden (id=3)
(3, 'Starters', 1), (3, 'Main Course', 2), (3, 'Breads', 3), (3, 'Rice & Biryani', 4), (3, 'Beverages', 5),
-- Dragon Wok (id=4)
(4, 'Starters', 1), (4, 'Main Course', 2), (4, 'Noodles & Rice', 3), (4, 'Soups', 4), (4, 'Beverages', 5),
-- South Spice (id=5)
(5, 'Dosas', 1), (5, 'Idli & Vada', 2), (5, 'Rice Items', 3), (5, 'Curries', 4), (5, 'Beverages', 5),
-- Biryani House (id=6)
(6, 'Biryani', 1), (6, 'Kebabs', 2), (6, 'Curries', 3), (6, 'Breads', 4), (6, 'Beverages', 5),
-- Sushi Station (id=7)
(7, 'Sushi Rolls', 1), (7, 'Sashimi', 2), (7, 'Starters', 3), (7, 'Mains', 4), (7, 'Beverages', 5),
-- Taco Fiesta (id=8)
(8, 'Tacos', 1), (8, 'Burritos', 2), (8, 'Nachos & Sides', 3), (8, 'Quesadillas', 4), (8, 'Beverages', 5),
-- Pasta Palace (id=9)
(9, 'Pasta', 1), (9, 'Pizza', 2), (9, 'Starters', 3), (9, 'Salads', 4), (9, 'Beverages', 5),
-- Healthy Bowl (id=10)
(10, 'Salads', 1), (10, 'Smoothie Bowls', 2), (10, 'Wraps', 3), (10, 'Juices', 4), (10, 'Snacks', 5),
-- BBQ Nation (id=11)
(11, 'BBQ Starters', 1), (11, 'Grills', 2), (11, 'Main Course', 3), (11, 'Breads', 4), (11, 'Beverages', 5),
-- Cafe Mocha (id=12)
(12, 'Coffee', 1), (12, 'Desserts', 2), (12, 'Sandwiches', 3), (12, 'Snacks', 4), (12, 'Cold Drinks', 5),
-- Kebab Corner (id=13)
(13, 'Kebabs', 1), (13, 'Rolls', 2), (13, 'Curries', 3), (13, 'Breads', 4), (13, 'Beverages', 5),
-- Dosa Delight (id=14)
(14, 'Dosas', 1), (14, 'Uttapam', 2), (14, 'Idli & Vada', 3), (14, 'Rice Items', 4), (14, 'Beverages', 5),
-- Thai Orchid (id=15)
(15, 'Starters', 1), (15, 'Curries', 2), (15, 'Noodles & Rice', 3), (15, 'Soups', 4), (15, 'Beverages', 5),
-- Sandwich Hub (id=16)
(16, 'Sandwiches', 1), (16, 'Wraps', 2), (16, 'Sides', 3), (16, 'Beverages', 4), (16, 'Desserts', 5),
-- Punjabi Dhaba (id=17)
(17, 'Starters', 1), (17, 'Main Course', 2), (17, 'Breads', 3), (17, 'Rice', 4), (17, 'Beverages', 5),
-- Ice Cream Factory (id=18)
(18, 'Ice Creams', 1), (18, 'Sundaes', 2), (18, 'Shakes', 3), (18, 'Waffles', 4), (18, 'Cakes', 5),
-- Noodle Bar (id=19)
(19, 'Noodles', 1), (19, 'Soups', 2), (19, 'Starters', 3), (19, 'Rice', 4), (19, 'Beverages', 5),
-- Vegan Kitchen (id=20)
(20, 'Starters', 1), (20, 'Main Course', 2), (20, 'Bowls', 3), (20, 'Desserts', 4), (20, 'Beverages', 5),
-- Seafood Shack (id=21)
(21, 'Starters', 1), (21, 'Grills', 2), (21, 'Curries', 3), (21, 'Rice & Breads', 4), (21, 'Beverages', 5),
-- Breakfast Club (id=22)
(22, 'Eggs', 1), (22, 'Pancakes & Waffles', 2), (22, 'Toast & Sandwiches', 3), (22, 'Beverages', 4), (22, 'Sides', 5);
