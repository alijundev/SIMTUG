import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ locals }) => {
    // Get all tasks for the current user (for calendar display)
    const tugas = await prisma.tugas.findMany({
        where: {
            mataKuliah: { mahasiswaId: locals.user!.id }
        },
        include: {
            mataKuliah: { select: { namaMatkul: true } }
        },
        orderBy: { tenggatWaktu: 'asc' }
    });

    return {
        tugas: tugas.map((t) => ({
            id: t.id,
            judulTugas: t.judulTugas,
            mataKuliah: t.mataKuliah.namaMatkul,
            tenggatWaktu: t.tenggatWaktu.toISOString(),
            tenggatDate: t.tenggatWaktu.toISOString().split('T')[0],
            tenggatTime: new Intl.DateTimeFormat('id-ID', {
                hour: '2-digit',
                minute: '2-digit'
            }).format(t.tenggatWaktu),
            prioritas: t.prioritas.toLowerCase(),
            status: t.status.toLowerCase().replace('_', '-')
        }))
    };
};
