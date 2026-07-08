import dotenv from 'dotenv';
import path from 'path';

export const getEnv = (): string => {
  const envName = process.env.ENV || "qa";
  const envFilePath = path.resolve("Env", `.env.${envName}`);
  dotenv.config({ path: envFilePath, override: true });

  const baseUrl = process.env.BASE_URL || process.env.baseurl;
  if (!baseUrl) {
    throw new Error(`BASE_URL is not defined in ${envFilePath}`);
  }

  return baseUrl;
};