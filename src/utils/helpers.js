// Reusable helper functions used across the app

// Generate a unique order ID like ORD1716123456789
const generateOrderId = () => {
  return `ORD${Date.now()}`;
};

// Generate a unique transaction ID like TXN1716123456789
const generateTransactionId = () => {
  return `TXN${Date.now()}`;
};

// Calculate cart subtotal from array of cart items
const calculateSubtotal = (cartItems) => {
  let subtotal = 0;
  for (let item of cartItems) {
    subtotal += item.price * item.quantity;
  }
  return subtotal;
};

// Calculate total item count in cart
const calculateItemCount = (cartItems) => {
  let count = 0;
  for (let item of cartItems) {
    count += item.quantity;
  }
  return count;
};

module.exports = {
  generateOrderId,
  generateTransactionId,
  calculateSubtotal,
  calculateItemCount,
};
