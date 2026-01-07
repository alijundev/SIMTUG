import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ locals }) => {
    const mahasiswaId = locals.user!.id;

    // Get task counts through mataKuliah relation
    const [totalTugas, tugasSelesai, tugasDikerjakan, tugasMendesak] = await Promise.all([
        prisma.tugas.count({
            where: { mataKuliah: { mahasiswaId } }
        }),
        prisma.tugas.count({
            where: { mataKuliah: { mahasiswaId }, status: 'SELESAI' }
        }),
        prisma.tugas.count({
            where: { mataKuliah: { mahasiswaId }, status: 'DIKERJAKAN' }
        }),
        prisma.tugas.count({
            where: {
                mataKuliah: { mahasiswaId },
                status: { not: 'SELESAI' },
                tenggatWaktu: { lte: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) }
            }
        })
    ]);

    // Get upcoming tasks
    const tugasMendatang = await prisma.tugas.findMany({
        where: {
            mataKuliah: { mahasiswaId },
            status: { not: 'SELESAI' }
        },
        include: {
            mataKuliah: { select: { namaMatkul: true } }
        },
        orderBy: { tenggatWaktu: 'asc' },
        take: 5
    });

    return {
        stats: {
            total: totalTugas,
            selesai: tugasSelesai,
            dikerjakan: tugasDikerjakan,
            mendesak: tugasMendesak
        },
        tugasMendatang: tugasMendatang.map((t) => ({
            id: t.id,
            judulTugas: t.judulTugas,
            mataKuliah: t.mataKuliah.namaMatkul,
            tenggatWaktu: t.tenggatWaktu.toISOString(),
            tenggatFormatted: new Intl.DateTimeFormat('id-ID', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
            }).format(t.tenggatWaktu),
            prioritas: t.prioritas.toLowerCase()
        }))
    };
};
