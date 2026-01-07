import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { prisma } from '$lib/server/db';

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();
        const namaMatkul = formData.get('name') as string;
        const namaDosen = formData.get('instructor') as string;
        const sks = parseInt(formData.get('credits') as string) || 3;

        // Validation
        if (!namaMatkul || namaMatkul.trim().length < 2) {
            return fail(400, { error: 'Nama mata kuliah wajib diisi' });
        }

        if (!namaDosen || namaDosen.trim().length < 2) {
            return fail(400, { error: 'Nama dosen wajib diisi' });
        }

        // Create matkul
        await prisma.mataKuliah.create({
            data: {
                mahasiswaId: locals.user!.id,
                namaMatkul: namaMatkul.trim(),
                namaDosen: namaDosen.trim(),
                sks
            }
        });

        throw redirect(302, '/matkul');
    }
};
