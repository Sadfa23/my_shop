// /app/api/auth/[...nextauth]/route.ts
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "../../../../../lib/prisma";
import bcrypt from 'bcrypt'
import type { NextAuthOptions } from "next-auth"


export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt", // use JWTs stored in a cookie
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password")
        }

        const user = await prisma.users.findUnique({
          where: {email: credentials.email}
        })
        if(!user) return null

        const isValid = await bcrypt.compare(credentials.password, user.password_hash);
        if (!isValid) return null
      

        return {
          id: user.id.toString(),
          email: user.email,
          role: user.user_roles
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",  // Optional: Custom login page
    error: "/auth/error", // Optional: Error page
  },
  secret: process.env.NEXTAUTH_SECRET, // Must be set for JWTs to work
  callbacks: {
    async jwt({ token, user }) {
      // If it's the initial login, add user info to token
      if (user) {
        token.id = user.id
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      // Add token data to session
      if (token) {
        session.user.id = token.id as string
        session.user.email = token.email as string
      }
      console.log("Session is created, ", session)
      return session
    },
  },
}


const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

/*
import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcrypt"
import { prisma } from "../../../../../lib/prisma"

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "login", // your custom login page
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = await prisma.users.findUnique({
          where: { email: credentials?.email },
        })

        if (!user || !credentials?.password) return null

        const isValid = await bcrypt.compare(credentials.password, user.password_hash)
        if (!isValid) return null

        return {
          id: user.id,
          email: user.email,
          role: user.user_roles,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id
        session.user.email = token.email
        session.user.role = token.role
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }*/
