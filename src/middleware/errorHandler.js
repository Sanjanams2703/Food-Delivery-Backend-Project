// This middleware catches any errors that happen in the app
// It runs when you call next(error) from any route

const errorHandler = (err, req, res, next) => {
  console.log("Error:", err.message);
  res.status(500);
  res.send("Something went wrong. Please try again.");
};

module.exports = errorHandler;
