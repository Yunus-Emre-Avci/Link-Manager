import bcrypt from "bcrypt";
import { H3Event } from "h3";

const SALT_ROUNDS = 10;

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Verify a password against a hash
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Set session cookie (HttpOnly, Secure)
 */
export function setSessionCookie(event: H3Event, userId: string) {
  setCookie(event, "session", userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

/**
 * Get user ID from session cookie
 */
export function getSessionUserId(event: H3Event): string | undefined {
  return getCookie(event, "session");
}

/**
 * Clear session cookie (logout)
 */
export function clearSessionCookie(event: H3Event) {
  deleteCookie(event, "session", {
    path: "/",
  });
}

/**
 * Get authenticated user or throw error
 */
export async function requireAuth(event: H3Event) {
  const userId = getSessionUserId(event);

  if (!userId) {
    throw createError({
      statusCode: 401,
      message: "Unauthorized - Please login",
    });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      createdAt: true,
    },
  });

  if (!user) {
    clearSessionCookie(event);
    throw createError({
      statusCode: 401,
      message: "Invalid session - Please login again",
    });
  }

  return user;
}
