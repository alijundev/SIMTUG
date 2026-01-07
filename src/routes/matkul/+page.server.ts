import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ locals }) => {
    // Fetch matkul for the logged-in user with task counts
    const mataKuliah = await prisma.mataKuliah.findMany({
        where: { mahasiswaId: locals.user!.id },
        include: {
            _count: {
                select: { tugas: true }
            },
            tugas: {
                select: { status: true }
            }
        },
        orderBy: { namaMatkul: 'asc' }
    });

    return {
        mataKuliah: mataKuliah.map((mk) => ({
            id: mk.id,
            namaMatkul: mk.namaMatkul,
            namaDosen: mk.namaDosen,
            sks: mk.sks,
            totalTugas: mk._count.tugas,
            tugasSelesai: mk.tugas.filter((t) => t.status === 'SELESAI').length,
            tugasAktif: mk.tugas.filter((t) => t.status !== 'SELESAI').length
        }))
    };
};
