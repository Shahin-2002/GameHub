const Joi = require("joi");

const categorySchema = Joi.object({
  title: Joi.string().min(3).max(50).required().messages({
    "string.empty": "عنوان نمی‌تواند خالی باشد",
    "string.min": "عنوان حداقل ۳ کاراکتر باشد",
    "any.required": "عنوان الزامی است",
  }),

  href: Joi.string()
    .pattern(/^[a-z0-9-]+$/i)
    .min(3)
    .max(50)
    .required()
    .messages({
      "string.empty": "لینک نمی‌تواند خالی باشد",
      "string.pattern.base": "href باید فقط شامل حروف، عدد و خط تیره باشد",
      "any.required": "href الزامی است",
    }),
});

module.exports = categorySchema;
