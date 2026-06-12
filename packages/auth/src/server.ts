import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@repo/db";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
    }),
    emailAndPassword: {
        enabled: true,
    },
    secret: process.env.BETTER_AUTH_SECRET || "a-very-secure-secret-key-123456789",
    // BetterAuth expects base URL of your API
    baseURL: process.env.API_BASE_URL || "http://localhost:3001/api/auth",
    trustedOrigins: [
        "http://localhost:3000",
    ],
});
