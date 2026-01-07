import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ locals }) => {
    // Fetch user's matkul for the dropdown
    const mataKuliah = await prisma.mataKuliah.findMany({
        where: { mahasiswaId: locals.user!.id },
        select: { id: true, namaMatkul: true },
        orderBy: { namaMatkul: 'asc' }
    });

    return { mataKuliah };
};

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();
        const judulTugas = formData.get('title') as string;
        const mataKuliahId = parseInt(formData.get('courseId') as string);
        const deskripsi = formData.get('description') as string || '';
        const deadline = formData.get('deadline') as string;
        const time = formData.get('time') as string || '23:59';
        const prioritas = (formData.get('priority') as string || 'sedang').toUpperCase();

        // Validation
        if (!judulTugas || judulTugas.trim().length < 1) {
            return fail(400, { error: 'Judul tugas wajib diisi' });
        }

        if (!mataKuliahId || isNaN(mataKuliahId)) {
            return fail(400, { error: 'Mata kuliah wajib dipilih' });
        }

        if (!deadline) {
            return fail(400, { error: 'Tenggat waktu wajib diisi' });
        }

        // Verify matkul belongs to user
        const mataKuliah = await prisma.mataKuliah.findFirst({
            where: { id: mataKuliahId, mahasiswaId: locals.user!.id }
        });

        if (!mataKuliah) {
            return fail(400, { error: 'Mata kuliah tidak ditemukan' });
        }

        // Parse deadline with time
        const tenggatWaktu = new Date(`${deadline}T${time}:00`);

        // Map priority
        let prioritasEnum: 'TINGGI' | 'SEDANG' | 'RENDAH' = 'SEDANG';
        if (prioritas === 'HIGH' || prioritas === 'TINGGI') prioritasEnum = 'TINGGI';
        else if (prioritas === 'LOW' || prioritas === 'RENDAH') prioritasEnum = 'RENDAH';

        // Create tugas
        await prisma.tugas.create({
            data: {
                mataKuliahId,
                judulTugas: judulTugas.trim(),
                deskripsi: deskripsi.trim() || null,
                tenggatWaktu,
                prioritas: prioritasEnum,
                status: 'BELUM_MULAI'
            }
        });

        throw redirect(302, '/tugas');
    }
};
