import NextAuth          from "next-auth"
import Github            from "next-auth/providers/github"
import GoogleProvider    from "next-auth/providers/google";

import {PrismaAdapter}   from "@auth/prisma-adapter";
import prisma            from "@/prisma/client";

export const Providers = {
  adapter   : PrismaAdapter(prisma),
  providers : [
    Github,
    GoogleProvider({
      clientId     : process.env.GOOGLE_CLIENT_ID,
      clientSecret : process.env.GOOGLE_CLIENT_SECRET
    })
    ],
}
 
export const { handlers, signIn, signOut, auth } = NextAuth(Providers)