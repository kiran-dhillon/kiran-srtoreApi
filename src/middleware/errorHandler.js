const { fail } = require('../utils/response');

const notFound = (req, res) => {
  return fail(res, 404, `Route not found: ${req.originalUrl}`);
};

const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'CastError') return fail(res, 400, 'Invalid id');
  if (err.code === 11000) return fail(res, 400, 'Duplicate value already exists');
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return fail(res, 400, message);
  }

  return fail(res, err.statusCode || 500, err.message || 'Server error');
};

module.exports = { notFound, errorHandler };
