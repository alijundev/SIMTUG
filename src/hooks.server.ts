import type { Handle } from '@sveltejs/kit';
import { validateSessionToken, SESSION_COOKIE_NAME, createSessionCookie, createBlankSessionCookie } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
    const sessionToken = event.cookies.get(SESSION_COOKIE_NAME);

    if (!sessionToken) {
        event.locals.user = null;
        event.locals.session = null;
        return resolve(event);
    }

    const result = await validateSessionToken(sessionToken);

    if (result) {
        // Session is valid
        event.locals.user = {
            id: result.user.id,
            email: result.user.email,
            namaLengkap: result.user.namaLengkap
        };
        event.locals.session = {
            id: result.session.id,
            expiresAt: result.session.expiresAt
        };

        // Refresh cookie if session was extended
        event.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 30 * 24 * 60 * 60 // 30 days
        });
    } else {
        // Session is invalid, clear cookie
        event.locals.user = null;
        event.locals.session = null;
        event.cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
    }

    return resolve(event);
};
