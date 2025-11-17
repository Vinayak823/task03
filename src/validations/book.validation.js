const Joi = require('joi');

const bookValidation = {
  createBook: Joi.object({
    title: Joi.string().min(1).max(200).required().messages({
      'string.empty': 'Title cannot be empty',
      'string.min': 'Title must be at least 1 character',
      'string.max': 'Title cannot exceed 200 characters',
      'any.required': 'Title is required'
    }),
    author: Joi.string().min(1).max(100).required().messages({
      'string.empty': 'Author cannot be empty',
      'string.min': 'Author must be at least 1 character',
      'string.max': 'Author cannot exceed 100 characters',
      'any.required': 'Author is required'
    })
  }),

  updateBook: Joi.object({
    title: Joi.string().min(1).max(200).optional(),
    author: Joi.string().min(1).max(100).optional()
  }).min(1) // At least one field must be provided
};

module.exports = bookValidation;