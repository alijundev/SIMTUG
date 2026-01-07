import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { verify } from '@node-rs/argon2';
import { generateSessionToken, createSession } from '$lib/server/auth';

export const load: PageServerLoad = async ({ locals }) => {
    // Redirect if already logged in
    if (locals.user) {
        throw redirect(302, '/dashboard');
    }
    return {};
};

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        const formData = await request.formData();
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        // Validation
        if (!email || !email.includes('@')) {
            return fail(400, { error: 'Email tidak valid' });
        }

        if (!password) {
            return fail(400, { error: 'Password wajib diisi' });
        }

        // Find user
        const mahasiswa = await prisma.mahasiswa.findUnique({
            where: { email: email.toLowerCase() }
        });

        if (!mahasiswa) {
            return fail(400, { error: 'Email atau password salah' });
        }

        // Verify password
        const validPassword = await verify(mahasiswa.kataSandi, password, {
            memoryCost: 19456,
            timeCost: 2,
            outputLen: 32,
            parallelism: 1
        });

        if (!validPassword) {
            return fail(400, { error: 'Email atau password salah' });
        }

        // Create session
        const token = generateSessionToken();
        await createSession(token, mahasiswa.id);

        // Set cookie
        cookies.set('simtug_session', token, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 30 * 24 * 60 * 60
        });

        throw redirect(302, '/dashboard');
    }
};
