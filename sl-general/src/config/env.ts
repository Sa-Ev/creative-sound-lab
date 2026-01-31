import dotenv from 'dotenv';
import {cleanEnv, makeValidator, port, str, url} from 'envalid';
import path from 'path';

dotenv.config({path: path.resolve(__dirname, '../../.env')});

const csv = makeValidator<string[]>((input: string) => {
  return input
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
});

export const env = cleanEnv(process.env, {
  DATABASE_URL: url(),
  SERVER_PORT: port(),
  ENV_TYPE: str({choices: ['dev', 'prod']}),
  WEBAPP_DOMAIN: str(),
  ALLOWED_ORIGINS: csv({default: []}),
  JWT_SECRET: str(),
  JWT_EXPIRE: str({
    desc: 'JWT expiration time (e.g., "30d", "24h", or seconds as number)',
    default: '30d',
    example: '30d',
  }),
  EMAIL_HOST: str(),
  EMAIL_PORT: port(),
  EMAIL_ADMIN: str(),
  EMAIL_ADMIN_PASS: str(),
  SMTP_SSL_PORT: port(),
  EMAIL_FROM: str(),
  RECAPTCHA_SECRET_KEY: str(),
});
