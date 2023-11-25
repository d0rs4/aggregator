import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "../../../../prisma/context"; // Update the path based on your project structure
export const options: NextAuthOptions = {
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
          const user = await prisma.users.findFirst({
            where: {
              firstname: credentials?.firstname,
              password: credentials?.password,
            },
          });

          if (user) {
            return { id: user.id, name: user.firstname, email: user.email }; // Adjust the properties based on your user schema
          } else {
            return null;
          }
        } catch (error) {
          console.error("Error during authentication:", error);
          return null;
        }
      },
    }),
  ],
};
