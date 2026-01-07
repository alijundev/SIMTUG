import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ params, locals }) => {
    const tugasId = parseInt(params.id);

    if (isNaN(tugasId)) {
        throw error(404, 'Tugas tidak ditemukan');
    }

    const tugas = await prisma.tugas.findFirst({
        where: {
            id: tugasId,
            mataKuliah: {
                mahasiswaId: locals.user!.id
            }
        },
        include: {
            mataKuliah: {
                select: { namaMatkul: true, namaDosen: true }
            }
        }
    });

    if (!tugas) {
        throw error(404, 'Tugas tidak ditemukan');
    }

    return {
        tugas: {
            id: tugas.id,
            judulTugas: tugas.judulTugas,
            deskripsi: tugas.deskripsi,
            mataKuliah: tugas.mataKuliah.namaMatkul,
            namaDosen: tugas.mataKuliah.namaDosen,
            tenggatWaktu: tugas.tenggatWaktu.toISOString(),
            tenggatFormatted: new Intl.DateTimeFormat('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }).format(tugas.tenggatWaktu),
            prioritas: tugas.prioritas.toLowerCase(),
            status: tugas.status.toLowerCase().replace('_', '-')
        }
    };
};

export const actions: Actions = {
    update: async ({ request, params, locals }) => {
        const tugasId = parseInt(params.id);
        const formData = await request.formData();
        const status = formData.get('status') as string;

        // Verify tugas belongs to user (through mataKuliah)
        const tugas = await prisma.tugas.findFirst({
            where: {
                id: tugasId,
                mataKuliah: { mahasiswaId: locals.user!.id }
            }
        });

        if (!tugas) {
            return fail(404, { error: 'Tugas tidak ditemukan' });
        }

        // Map status
        let dbStatus: 'BELUM_MULAI' | 'DIKERJAKAN' | 'SELESAI' = 'BELUM_MULAI';
        if (status === 'dikerjakan' || status === 'in-progress') dbStatus = 'DIKERJAKAN';
        else if (status === 'selesai' || status === 'completed') dbStatus = 'SELESAI';

        // Update tugas
        await prisma.tugas.update({
            where: { id: tugasId },
            data: { status: dbStatus }
        });

        return { success: true };
    },

    delete: async ({ params, locals }) => {
        const tugasId = parseInt(params.id);

        // Verify tugas belongs to user
        const tugas = await prisma.tugas.findFirst({
            where: {
                id: tugasId,
                mataKuliah: { mahasiswaId: locals.user!.id }
            }
        });

        if (!tugas) {
            return fail(404, { error: 'Tugas tidak ditemukan' });
        }

        // Delete tugas
        await prisma.tugas.delete({
            where: { id: tugasId }
        });

        throw redirect(302, '/tugas');
    }
};
