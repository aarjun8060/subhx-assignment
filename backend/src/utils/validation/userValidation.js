import joi from "joi";

export const schemaKeys = joi
  .object({
    name: joi.string().min(2).max(100).required(),
    password: joi.string().min(6).required(),
    email: joi
      .string()
      .email({ tlds: { allow: false } })
      .required(),
    userType: joi.number().allow(0),
    isActive: joi.boolean(),
    isDeleted: joi.boolean(),
  })
  .unknown(false);
