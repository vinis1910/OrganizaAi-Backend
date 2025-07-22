import * as Joi from 'joi'

export const envValidationSchema = Joi.object({
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().default(5432),
  DB_USER: Joi.string().required(),
  DB_PASS: Joi.string().required(),
  DB_NAME: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  OPENAI_API_KEY: Joi.string().required(),
  PORT: Joi.number().required(),
  WHATSAPP_API_URL: Joi.string().required(),
  WHATSAPP_INSTANCE: Joi.string().required(),
  WHATSAPP_API_KEY: Joi.string().required(),
  RABBITMQ_URL: Joi.string().required()
})
