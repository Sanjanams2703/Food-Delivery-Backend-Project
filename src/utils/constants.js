// All constant values used across the app

const PAYMENT_METHODS = ["cash", "card", "upi", "wallet"];

const ORDER_STATUSES = ["placed", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];

const ADDRESS_TYPES = ["home", "work", "other"];

const DEFAULT_DELIVERY_RADIUS_KM = 10;

const DEFAULT_DELIVERY_FEE = 30;

const DEFAULT_PREP_TIME_MINUTES = 30;

module.exports = {
  PAYMENT_METHODS,
  ORDER_STATUSES,
  ADDRESS_TYPES,
  DEFAULT_DELIVERY_RADIUS_KM,
  DEFAULT_DELIVERY_FEE,
  DEFAULT_PREP_TIME_MINUTES,
};
