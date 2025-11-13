import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts", // path to your schema file
  out: "./drizzle",             // where migrations will be stored
  dialect: "postgresql",        // or "sqlite", "mysql"
  dbCredentials: {
    url: process.env.DATABASE_URL!, // set in your .env file
  },
});