const Joi = require("joi");

const updateCategorySchema = Joi.object({
  title: Joi.string().min(3).max(50).messages({
    "string.empty": "عنوان نمی‌تواند خالی باشد",
    "string.min": "عنوان حداقل ۳ کاراکتر باشد",
  }),

  href: Joi.string()
    .pattern(/^[a-z0-9-]+$/i)
    .min(3)
    .max(50)
    .messages({
      "string.empty": "href نمی‌تواند خالی باشد",
      "string.pattern.base": "href باید شامل حروف انگلیسی، اعداد یا - باشد",
    }),
}).min(1); // حداقل یک فیلد باید ارسال شود

module.exports = updateCategorySchema;
