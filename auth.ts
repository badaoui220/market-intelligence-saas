import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import bcrypt from "bcryptjs";
import { z } from "zod";

// In-memory user store (replace with database in production)
interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  plan: "starter" | "growth" | "enterprise";
  createdAt: Date;
}

const users: Map<string, User> = new Map();

// Seed demo user
const demoPassword = bcrypt.hashSync("demo123", 10);
users.set("demo@marketpulse.ai", {
  id: "demo-user-1",
  email: "demo@marketpulse.ai",
  name: "Demo User",
  password: demoPassword,
  plan: "growth",
  createdAt: new Date(),
});

export async function getUser(email: string): Promise<User | undefined> {
  return users.get(email);
}

export async function createUser(
  email: string,
  password: string,
  name: string
): Promise<Omit<User, "password">> {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user: User = {
    id: Date.now().toString(),
    email,
    name,
    password: hashedPassword,
    plan: "starter",
    createdAt: new Date(),
  };
  users.set(email, user);

  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email);

          if (!user) return null;

          const passwordsMatch = await bcrypt.compare(password, user.password);

          if (passwordsMatch) {
            // Return user without password
            return {
              id: user.id,
              email: user.email,
              name: user.name,
              plan: user.plan,
            };
          }
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.plan = (user as any).plan;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as any).plan = token.plan;
      }
      return session;
    },
  },
});
