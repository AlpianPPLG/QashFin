import { NextRequest, NextResponse } from "next/server";
import { extractBearerToken, verifyAccessToken, TokenPayload } from "./auth";

// ============================================
// TYPES
// ============================================

export interface AuthenticatedRequest extends NextRequest {
  user?: TokenPayload;
}

export type AuthenticatedHandler = (
  request: AuthenticatedRequest,
  context?: { params: Promise<Record<string, string>> }
) => Promise<NextResponse>;

// ============================================
// RESPONSE HELPERS
// ============================================

export function unauthorizedResponse(message = "Unauthorized") {
  return NextResponse.json({ error: message }, { status: 401 });
}

export function forbiddenResponse(message = "Forbidden") {
  return NextResponse.json({ error: message }, { status: 403 });
}

// ============================================
// AUTH MIDDLEWARE
// ============================================

/**
 * Middleware wrapper for protected API routes
 * Validates JWT and injects user info into request
 */
export function withAuth(handler: AuthenticatedHandler): AuthenticatedHandler {
  return async (request: AuthenticatedRequest, context) => {
    const authHeader = request.headers.get("authorization");
    const token = extractBearerToken(authHeader);

    if (!token) {
      return unauthorizedResponse("Token tidak ditemukan");
    }

    const payload = verifyAccessToken(token);

    if (!payload) {
      return unauthorizedResponse("Token tidak valid atau kadaluarsa");
    }

    // Inject user info into request
    request.user = payload;

    return handler(request, context);
  };
}

/**
 * Get current user from request (for use in API routes)
 */
export function getCurrentUser(request: AuthenticatedRequest): TokenPayload | null {
  return request.user || null;
}

/**
 * Validate that user has access to a resource
 */
export function validateOwnership(
  request: AuthenticatedRequest,
  resourceUserId: string
): boolean {
  const user = getCurrentUser(request);
  return user !== null && user.userId === resourceUserId;
}

/**
 * Create a response with unauthorized error if user doesn't own resource
 */
export function requireOwnership(
  request: AuthenticatedRequest,
  resourceUserId: string
): NextResponse | null {
  if (!validateOwnership(request, resourceUserId)) {
    return forbiddenResponse("Anda tidak memiliki akses ke resource ini");
  }
  return null;
}
