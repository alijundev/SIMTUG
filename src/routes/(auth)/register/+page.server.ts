import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { hash } from '@node-rs/argon2';
import { generateSessionToken, createSession, createSessionCookie } from '$lib/server/auth';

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
        const namaLengkap = formData.get('name') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;

        // Validation
        if (!namaLengkap || namaLengkap.trim().length < 2) {
            return fail(400, { error: 'Nama lengkap minimal 2 karakter' });
        }

        if (!email || !email.includes('@')) {
            return fail(400, { error: 'Email tidak valid' });
        }

        if (!password || password.length < 6) {
            return fail(400, { error: 'Password minimal 6 karakter' });
        }

        if (password !== confirmPassword) {
            return fail(400, { error: 'Password tidak cocok' });
        }

        // Check if email already exists
        const existingUser = await prisma.mahasiswa.findUnique({
            where: { email: email.toLowerCase() }
        });

        if (existingUser) {
            return fail(400, { error: 'Email sudah terdaftar' });
        }

        // Hash password
        const kataSandi = await hash(password, {
            memoryCost: 19456,
            timeCost: 2,
            outputLen: 32,
            parallelism: 1
        });

        // Create user
        const mahasiswa = await prisma.mahasiswa.create({
            data: {
                email: email.toLowerCase(),
                namaLengkap: namaLengkap.trim(),
                kataSandi
            }
        });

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
