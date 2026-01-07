import { encodeBase32LowerCaseNoPadding, encodeHexLowerCase } from '@oslojs/encoding';
import { sha256 } from '@oslojs/crypto/sha2';
import { prisma } from './db';
import type { Mahasiswa, Session } from '@prisma/client';

// Session configuration
const SESSION_EXPIRY_DAYS = 30;
const SESSION_REFRESH_DAYS = 15;

// Generate a cryptographically secure session token
export function generateSessionToken(): string {
    const bytes = new Uint8Array(20);
    crypto.getRandomValues(bytes);
    return encodeBase32LowerCaseNoPadding(bytes);
}

// Create a session ID from token (hashed for storage)
function createSessionId(token: string): string {
    return encodeHexLowerCase(sha256(new TextEncoder().encode(token)));
}

// Create a new session for a mahasiswa
export async function createSession(token: string, mahasiswaId: string): Promise<Session> {
    const sessionId = createSessionId(token);
    const expiresAt = new Date(Date.now() + SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000);

    const session = await prisma.session.create({
        data: {
            id: sessionId,
            mahasiswaId,
            expiresAt
        }
    });

    return session;
}

// Validate a session token and return session + mahasiswa if valid
export async function validateSessionToken(
    token: string
): Promise<{ session: Session; user: Mahasiswa } | null> {
    const sessionId = createSessionId(token);

    const session = await prisma.session.findUnique({
        where: { id: sessionId },
        include: { mahasiswa: true }
    });

    if (!session) {
        return null;
    }

    // Check if session is expired
    if (Date.now() >= session.expiresAt.getTime()) {
        await prisma.session.delete({ where: { id: sessionId } });
        return null;
    }

    // Refresh session if it's close to expiring
    const refreshThreshold = new Date(Date.now() + SESSION_REFRESH_DAYS * 24 * 60 * 60 * 1000);
    if (session.expiresAt <= refreshThreshold) {
        session.expiresAt = new Date(Date.now() + SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
        await prisma.session.update({
            where: { id: sessionId },
            data: { expiresAt: session.expiresAt }
        });
    }

    return { session, user: session.mahasiswa };
}

// Invalidate a session
export async function invalidateSession(sessionId: string): Promise<void> {
    await prisma.session.delete({ where: { id: sessionId } }).catch(() => {
        // Ignore if session doesn't exist
    });
}

// Invalidate all sessions for a mahasiswa
export async function invalidateMahasiswaSessions(mahasiswaId: string): Promise<void> {
    await prisma.session.deleteMany({ where: { mahasiswaId } });
}

// Cookie configuration
export const SESSION_COOKIE_NAME = 'simtug_session';

export function createSessionCookie(token: string): string {
    return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_EXPIRY_DAYS * 24 * 60 * 60}`;
}

export function createBlankSessionCookie(): string {
    return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

// Mahasiswa type without password for client-side use
export type SafeMahasiswa = Omit<Mahasiswa, 'kataSandi'>;
