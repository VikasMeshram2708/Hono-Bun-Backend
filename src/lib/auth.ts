import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db";
import { openAPI } from "better-auth/plugins";
import { customSendMail } from "./send-mail";

export const auth = betterAuth({
  emailVerification: {
    sendOnSignUp: true,
    sendVerificationEmail: async ({ token, url, user }) => {
      customSendMail({
        to: user.email,
        subject: "Verify your email",
        text: `Click here to verify: ${url}`,
      });
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  plugins: [openAPI()],
});
