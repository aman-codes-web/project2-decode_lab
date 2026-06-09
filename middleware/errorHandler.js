const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json("something went wrong on the server");
};

module.exports = errorHandler;
