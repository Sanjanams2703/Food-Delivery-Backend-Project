// Reusable validation functions used across controllers

// Check if email format is valid
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Check if phone format is valid
const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone);
};

// Check if a rating is between 1 and 5
const isValidRating = (rating) => {
  return rating >= 1 && rating <= 5;
};

// Check if payment method is valid
const isValidPaymentMethod = (method) => {
  const validMethods = ["cash", "card", "upi", "wallet"];
  return validMethods.includes(method);
};

// Check if address type is valid
const isValidAddressType = (type) => {
  const validTypes = ["home", "work", "other"];
  return validTypes.includes(type);
};

// Check if order status is valid
const isValidOrderStatus = (status) => {
  const validStatuses = ["confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];
  return validStatuses.includes(status);
};

module.exports = {
  isValidEmail,
  isValidPhone,
  isValidRating,
  isValidPaymentMethod,
  isValidAddressType,
  isValidOrderStatus,
};
