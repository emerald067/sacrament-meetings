import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().email(),
            password: z.string().min(8),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const { email, password } = parsedCredentials.data;

        const adminEmail =
          process.env.AUTH_ADMIN_EMAIL?.trim().toLowerCase();

        const encodedHash =
          process.env.AUTH_ADMIN_PASSWORD_HASH_B64;

        if (!adminEmail || !encodedHash) {
          throw new Error(
            "Authentication environment variables are missing.",
          );
        }

        const adminPasswordHash = Buffer.from(
          encodedHash,
          "base64",
        ).toString("utf8");

        const validHash =
          /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(
            adminPasswordHash,
          );

        if (!validHash) {
          throw new Error("The configured password hash is invalid.");
        }

        if (email.trim().toLowerCase() !== adminEmail) {
          return null;
        }

        const passwordMatches = await bcrypt.compare(
          password,
          adminPasswordHash,
        );

        if (!passwordMatches) {
          return null;
        }

        return {
          id: "bishopric-admin",
          name: "Bishopric Administrator",
          email: adminEmail,
        };
      },
    }),
  ],
});