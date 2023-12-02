import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "../../../../prisma/context"; // Update the path based on your project structure
export const options: NextAuthOptions = {
  pages: {
    signIn: "/signin",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        firstname: {
          label: "Firstname",
          type: "text",
          placeholder: "your firstname",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        try {
          // Ensure credentials.password is defined
          if (!credentials?.password) {
            return null;
          }

          const user = await prisma.users.findFirst({
            where: {
              firstname: credentials.firstname,
            },
          });

          if (
            user &&
            (await bcrypt.compare(credentials.password, user.password || ""))
          ) {
            // Passwords match, authentication successful
            return {
              id: user.id,
              firstname: user.firstname,
              lastname: user.lastname,
              email: user.email,
            };
          } else {
            // User not found or passwords don't match
            return null;
          }
        } catch (error) {
          console.error("Error during authentication:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    session: ({ session, token }) => {
      console.log("Session Callback", { session, token });
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
          randomKey: token.randomKey,
          firstname: token.firstname,
          lastname: token.lastname,
        },
      };
    },
    jwt: ({ token, user }) => {
      console.log("JWT Callback", { token, user });
      if (user) {
        const u = user as unknown as any;
        return {
          ...token,
          id: u.id,
          randomKey: u.randomKey,
          firstname: u.firstname,
          lastname: u.lastname,
        };
      }
      return token;
    },
  },
};
