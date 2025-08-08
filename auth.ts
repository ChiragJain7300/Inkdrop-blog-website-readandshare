import NextAuth, { User } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { getUserFromDb, verifyPassword } from "./lib/authHelpers";
import { signInSchema } from "./lib/schemaValidation";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        try {
          const validateCreden = signInSchema.safeParse(credentials);

          if (!validateCreden.success) {
            console.log("Invalid credentials format:", validateCreden.error);
            return null;
          }
          console.log("from auth.ts(20) validateCreden", validateCreden);

          const { email, password } = validateCreden.data;
          // logic to verify if the user exists
          const user = await getUserFromDb(email);

          if (!user) {
            // No user found, so this is their first attempt to login
            // Optionally, this is also the place you could do a user registration
            console.log("User not found");
            return null;
          }
          const isValidPassword = await verifyPassword(password, user.password);

          if (!isValidPassword) {
            console.log("Invalid password");
            return null;
          }
          // return user object with their profile data
          return {
            id: user._id.toString(),
            email: user.email,
            username: user.username,
          } as User;
        } catch (error) {
          console.error("Authentication error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.username = user.username;
      return token;
    },
    async session({ session, token }) {
      if (token) {
        // Add custom fields to session
        session.user.id = token.sub!;
        session.user.username = token.username as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin", // Optional: custom sign-in page
  },
  session: {
    strategy: "jwt",
  },
});

declare module "next-auth" {
  interface User {
    username?: string;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      username?: string;
    };
  }
}
