type Env = Record<string, string | undefined>;

const requiredKeys = [
  'DATABASE_URL',
  'JWT_ACCESS_SECRET',
  'ADMIN_LOGIN',
  'ADMIN_PASSWORD_HASH',
] as const;

export function validateEnv(config: Env): Env {
  for (const key of requiredKeys) {
    if (!config[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  return config;
}
