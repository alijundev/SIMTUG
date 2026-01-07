import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ url, locals }) => {
    const status = url.searchParams.get('status');
    const search = url.searchParams.get('search');

    // Build where clause - tugas is related through mataKuliah
    const where: any = {
        mataKuliah: {
            mahasiswaId: locals.user!.id
        }
    };

    if (status === 'active') {
        where.status = { not: 'SELESAI' };
    } else if (status === 'completed') {
        where.status = 'SELESAI';
    }

    if (search) {
        where.judulTugas = { contains: search };
    }

    const tugas = await prisma.tugas.findMany({
        where,
        include: {
            mataKuliah: {
                select: { namaMatkul: true }
            }
        },
        orderBy: { tenggatWaktu: 'asc' }
    });

    return {
        tugas: tugas.map((t) => ({
            id: t.id,
            judulTugas: t.judulTugas,
            deskripsi: t.deskripsi,
            mataKuliah: t.mataKuliah.namaMatkul,
            tenggatWaktu: t.tenggatWaktu.toISOString(),
            tenggatFormatted: new Intl.DateTimeFormat('id-ID', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
            }).format(t.tenggatWaktu),
            prioritas: t.prioritas.toLowerCase(),
            status: t.status.toLowerCase().replace('_', '-')
        }))
    };
};
