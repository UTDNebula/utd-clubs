import { type Config } from 'drizzle-kit';

export default {
  schema: './src/server/db/schema',
  out: './src/server/db/migrations',
  migrations: {
    prefix: 'timestamp',
  },
  dialect: 'postgresql',
  dbCredentials: {
    // Drizzle Kit needs a direct connection for migrations. The application
    // continues to use the pooled DATABASE_URL for normal query traffic.
    url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || '',
  },
  verbose: true,
} satisfies Config;
