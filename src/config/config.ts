import * as Joi from 'joi';
import * as dotenv from 'dotenv';
dotenv.config();

// define validation for all the env vars
const envVarsSchema = Joi.object({
  NODE_ENV: Joi.string()
    .allow('development', 'production')
    .default('development'),

  APP_PORT: Joi.number().default(8080),

  DATABASE_CONNECTION: Joi.string().required(),
  DATABASE_HOST: Joi.string().required(),
  DATABASE_PORT: Joi.string().required(),
  DATABASE_USERNAME: Joi.string().required(),
  DATABASE_PASSWORD: Joi.string().required(),
  DATABASE_DB_NAME: Joi.string().required(),
})
  .unknown()
  .required();

const { error, value: envVars } = envVarsSchema.validate(process.env);
if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export const config = () => ({
  env: envVars.NODE_ENV,
  port: envVars.APP_PORT,

  connectionsDB: {
    type: envVars.DATABASE_CONNECTION,
    host: envVars.DATABASE_HOST,
    port: envVars.DATABASE_PORT,
    database: envVars.DATABASE_DB_NAME,
    username: envVars.DATABASE_USERNAME,
    password: envVars.DATABASE_PASSWORD,
  },
});
