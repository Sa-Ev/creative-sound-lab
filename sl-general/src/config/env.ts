import dotenv from 'dotenv';
import {cleanEnv, makeValidator, port, str, url} from 'envalid';

dotenv.config();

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
});
