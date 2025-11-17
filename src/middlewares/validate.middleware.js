const { errorResponse } = require('../utils/apiResponse');
const { HTTP_STATUS } = require('../constants/httpStatus');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false, // Show all errors
      stripUnknown: true // Remove unknown fields
    });

    if (error) {
      const errors = error.details.map(detail => detail.message);
      return errorResponse(
        res,
        'Validation failed',
        HTTP_STATUS.BAD_REQUEST,
        errors
      );
    }

    next();
  };
};

module.exports = validate;