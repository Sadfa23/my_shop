// lib/auth.ts
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getToken } from "next-auth/jwt";

import { NextRequest } from "next/server";

export async function getAuthUser(req: NextRequest) {

  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

    console.log("Token from getAuthUser", token);

    if (!token || !token.email || !token.id) {
      throw new Error("Unauthorized");
    }

    return {
      id: token.id,
      email: token.email,
      name: token.name,
      role: token.role,
    };
  } catch (error) {
    console.log("Error getting session", error);
    throw new Error("Internal server error");
  }
  
}


