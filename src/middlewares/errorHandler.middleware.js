const { errorResponse } = require('../utils/apiResponse');
const { HTTP_STATUS } = require('../constants/httpStatus');

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Handle known errors
  if (err.message === 'Book not found') {
    return errorResponse(
      res,
      err.message,
      HTTP_STATUS.NOT_FOUND
    );
  }

  // Handle unknown errors
  return errorResponse(
    res,
    'Internal server error',
    HTTP_STATUS.INTERNAL_SERVER_ERROR,
    process.env.NODE_ENV === 'development' ? [err.message] : []
  );
};

module.exports = errorHandler;