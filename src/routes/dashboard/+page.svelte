<script lang="ts">
	import { Clock, CheckCircle, AlertTriangle, FileText } from 'lucide-svelte';
	import * as Card from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Button } from '$lib/components/ui/button';
	import { BookOpen } from 'lucide-svelte';

	let { data } = $props();

	// Dynamic stats from server
	const stats = $derived([
		{ label: 'Tugas Aktif', value: data.stats.total - data.stats.selesai, icon: Clock, color: 'text-info' },
		{ label: 'Mendesak', value: data.stats.mendesak, icon: AlertTriangle, color: 'text-warning' },
		{ label: 'Selesai', value: data.stats.selesai, icon: CheckCircle, color: 'text-success' },
		{ label: 'Total Tugas', value: data.stats.total, icon: FileText, color: 'text-primary' }
	]);

	function getPriorityColor(prioritas: string) {
		switch (prioritas) {
			case 'tinggi':
				return 'bg-priority-high';
			case 'sedang':
				return 'bg-priority-medium';
			case 'rendah':
				return 'bg-priority-low';
			default:
				return 'bg-muted';
		}
	}

	function getPriorityBadge(prioritas: string) {
		switch (prioritas) {
			case 'tinggi':
				return {
					label: 'URGENT',
					class: 'bg-priority-high/20 text-priority-high border-priority-high/30'
				};
			case 'sedang':
				return {
					label: 'SEDANG',
					class: 'bg-priority-medium/20 text-priority-medium border-priority-medium/30'
				};
			case 'rendah':
				return {
					label: 'RENDAH',
					class: 'bg-priority-low/20 text-priority-low border-priority-low/30'
				};
			default:
				return { label: 'NORMAL', class: '' };
		}
	}
</script>

<div class="space-y-6">
	<!-- Header -->
	<div class="space-y-1">
		<h1 class="text-2xl font-bold lg:text-3xl">Selamat Datang, {data.user?.namaLengkap?.split(' ')[0]}! 👋</h1>
		<p class="text-muted-foreground">
			{#if data.tugasMendatang.length > 0}
				Kamu punya {data.tugasMendatang.length} tugas yang perlu dikerjakan
			{:else}
				Tidak ada tugas mendesak. Bagus! 🎉
			{/if}
		</p>
	</div>

	<!-- Quick Stats -->
	<div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
		{#each stats as stat}
			{@const Icon = stat.icon}
			<Card.Root class="glass border-border/50 transition-all hover:glow-primary/10">
				<Card.Content class="flex items-center gap-3 p-4">
					<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
						<Icon class="h-5 w-5 {stat.color}" />
					</div>
					<div>
						<p class="text-2xl font-bold">{stat.value}</p>
						<p class="text-xs text-muted-foreground">{stat.label}</p>
					</div>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>

	<!-- Urgent Tasks -->
	<div class="space-y-4">
		<div class="flex items-center justify-between">
			<h2 class="text-lg font-semibold">Tugas Mendatang</h2>
			<Button variant="ghost" size="sm" href="/tugas" class="text-primary hover:text-primary">
				Lihat Semua →
			</Button>
		</div>

		<div class="space-y-3">
			{#each data.tugasMendatang as tugas}
				{@const priorityBadge = getPriorityBadge(tugas.prioritas)}
				<Card.Root
					class="glass overflow-hidden border-border/50 transition-all hover:border-primary/30"
				>
					<div class="flex">
						<!-- Priority Indicator -->
						<div class="w-1 {getPriorityColor(tugas.prioritas)}"></div>

						<Card.Content class="flex-1 p-4">
							<div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
								<div class="flex-1 space-y-2">
									<div class="flex items-start justify-between gap-2">
										<h3 class="font-medium">{tugas.judulTugas}</h3>
										<Badge variant="outline" class={priorityBadge.class}>
											{priorityBadge.label}
										</Badge>
									</div>

									<div class="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
										<span class="flex items-center gap-1">
											<BookOpen class="h-3.5 w-3.5" />
											{tugas.mataKuliah}
										</span>
										<span class="flex items-center gap-1">
											<Clock class="h-3.5 w-3.5" />
											{tugas.tenggatFormatted}
										</span>
									</div>
								</div>

								<div class="flex items-center gap-2">
									<Button variant="ghost" size="sm" href="/tugas/{tugas.id}">Detail →</Button>
								</div>
							</div>
						</Card.Content>
					</div>
				</Card.Root>
			{:else}
				<Card.Root class="glass border-border/50 p-8 text-center">
					<div class="flex flex-col items-center gap-4">
						<CheckCircle class="h-12 w-12 text-success" />
						<div>
							<h3 class="font-medium">Tidak ada tugas mendatang</h3>
							<p class="text-sm text-muted-foreground">Tambahkan tugas baru untuk mulai melacak</p>
						</div>
						<Button class="gradient-primary" href="/tugas/tambah">Tambah Tugas</Button>
					</div>
				</Card.Root>
			{/each}
		</div>
	</div>
</div>
