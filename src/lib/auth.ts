import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import type { IUser } from "@/models/User";
import { getEnv } from "./env";

// ─── Config ────────────────────────────────────────────

const { JWT_SECRET } = getEnv();
const TOKEN_NAME = "catalyst_session";
const TOKEN_EXPIRY = "7d";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

// ─── JWT Payload ───────────────────────────────────────

export interface JWTPayload {
  userId: string;
  email: string;
  role: "user" | "admin";
}

// ─── Sign Token ────────────────────────────────────────

export function signToken(user: Pick<IUser, "_id" | "email" | "role">): string {
  const payload: JWTPayload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  };

  return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

// ─── Verify Token ──────────────────────────────────────

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

// ─── Set Auth Cookie ───────────────────────────────────

export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}

// ─── Remove Auth Cookie ────────────────────────────────

export async function removeAuthCookie(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(TOKEN_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    path: "/",
  });
}

// ─── Get Current Token from Cookies ────────────────────

export async function getAuthToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_NAME)?.value ?? null;
  return token;
}

// ─── Get Current User from Token ───────────────────────

export async function getCurrentUser(): Promise<JWTPayload | null> {
  const token = await getAuthToken();
  if (!token) return null;
  return verifyToken(token);
}
