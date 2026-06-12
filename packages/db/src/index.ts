import { config } from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Automatically locate and load the root .env file in the monorepo workspace
let currentDir = process.cwd();
while (currentDir !== path.parse(currentDir).root) {
  const envPath = path.join(currentDir, '.env');
  if (fs.existsSync(envPath)) {
    config({ path: envPath });
    break;
  }
  currentDir = path.dirname(currentDir);
}

import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema.js';

export const db = drizzle(process.env.DATABASE_URL || "postgres://dummy:dummy@dummy/dummy", { schema });
export * from './schema.js';