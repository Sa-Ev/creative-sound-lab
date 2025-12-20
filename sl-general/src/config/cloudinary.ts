import {v2 as cloudinary} from 'cloudinary';
import dotenv from 'dotenv';
import {cleanEnv, str} from 'envalid';
import path from 'path';

dotenv.config({path: path.resolve(__dirname, '../../.env')});

export const cloudEnv = cleanEnv(process.env, {
  CLOUDINARY_CLOUD_NAME: str(),
  CLOUDINARY_API_KEY: str(),
  CLOUDINARY_API_SECRET: str(),
});

cloudinary.config({
  cloud_name: cloudEnv.CLOUDINARY_CLOUD_NAME,
  api_key: cloudEnv.CLOUDINARY_API_KEY,
  api_secret: cloudEnv.CLOUDINARY_API_SECRET,
  secure: true,
});

export {cloudinary};
