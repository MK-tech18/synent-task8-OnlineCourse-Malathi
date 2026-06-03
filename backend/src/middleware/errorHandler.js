exports.errorHandler = (err, req, res, next) => {
  if (!err.statusCode && err.isOperational) {
    err.statusCode = 400;
  }
  err.statusCode = err.statusCode || 500;

  if (process.env.NODE_ENV === 'development') {
    console.error('Error Details:', err);
  }

  // Database not connected / query buffering timeout
  if (
    err.name === 'MongoNotConnectedError' ||
    err.message?.includes('buffering timed out')
  ) {
    err.message = 'Database is not connected. Start MongoDB and restart the backend server.';
    err.statusCode = 503;
  }

  // Mongoose validation failed (data rejected before save)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    err.message = messages.join('. ');
    err.statusCode = 400;
  }

  // Wrong MongoDB ID error
  if (err.name === 'CastError') {
    err.message = `Resource not found. Invalid: ${err.path}`;
    err.statusCode = 400;
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    err.message = `Duplicate value for ${field}`;
    err.statusCode = 400;
  }

  // JWT error
  if (err.name === 'JsonWebTokenError') {
    err.message = 'JSON Web Token is invalid, try again';
    err.statusCode = 400;
  }

  // JWT expired error
  if (err.name === 'TokenExpiredError') {
    err.message = 'JSON Web Token is expired, try again';
    err.statusCode = 400;
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};

exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
