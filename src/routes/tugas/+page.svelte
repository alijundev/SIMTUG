<script lang="ts">
	import { goto } from '$app/navigation';
	import { Plus, Search, Filter, BookOpen, Clock, MoreVertical, FileText } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Badge } from '$lib/components/ui/badge';
	import * as Card from '$lib/components/ui/card';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';

	// Get data from server
	let { data } = $props();

	let searchQuery = $state('');
	let activeFilter = $state('all');

	const filters = [
		{ value: 'all', label: 'Semua' },
		{ value: 'active', label: 'Aktif' },
		{ value: 'completed', label: 'Selesai' }
	];

	const filteredTugas = $derived(
		data.tugas.filter((t) => {
			const matchesSearch = t.judulTugas.toLowerCase().includes(searchQuery.toLowerCase());
			if (activeFilter === 'all') return matchesSearch;
			if (activeFilter === 'active') return matchesSearch && t.status !== 'selesai';
			if (activeFilter === 'completed') return matchesSearch && t.status === 'selesai';
			return matchesSearch;
		})
	);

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

	function getStatusLabel(status: string) {
		switch (status) {
			case 'dikerjakan':
				return 'Dikerjakan';
			case 'belum-mulai':
				return 'Belum Mulai';
			case 'selesai':
				return 'Selesai';
			default:
				return status;
		}
	}
</script>

<svelte:head>
	<title>Daftar Tugas - SIMTUG</title>
</svelte:head>

<div class="space-y-6">
	<!-- Header -->
	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold">📝 Daftar Tugas</h1>
			<p class="text-muted-foreground">{data.tugas.length} tugas tercatat</p>
		</div>
		<Button class="gradient-primary gap-2" href="/tugas/tambah">
			<Plus class="h-4 w-4" />
			Tambah Tugas
		</Button>
	</div>

	<!-- Filters & Search -->
	<Card.Root class="glass border-border/50">
		<Card.Content class="p-4">
			<div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div class="relative flex-1 lg:max-w-sm">
					<Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
					<Input placeholder="Cari tugas..." class="pl-10" bind:value={searchQuery} />
				</div>
				<div class="flex gap-2">
					{#each filters as filter}
						<Button
							variant={activeFilter === filter.value ? 'default' : 'outline'}
							size="sm"
							onclick={() => (activeFilter = filter.value)}
						>
							{filter.label}
						</Button>
					{/each}
				</div>
			</div>
		</Card.Content>
	</Card.Root>

	<!-- Task List -->
	<div class="space-y-3">
		{#each filteredTugas as tugas}
			{@const priorityBadge = getPriorityBadge(tugas.prioritas)}
			<Card.Root
				class="glass overflow-hidden border-border/50 transition-all hover:border-primary/30"
			>
				<div class="flex">
					<!-- Priority Indicator -->
					<div class="w-1 {getPriorityColor(tugas.prioritas)}"></div>

					<div class="flex-1 p-4">
						<div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
							<div class="space-y-2">
								<div class="flex flex-wrap items-center gap-2">
									<h3
										class="font-medium {tugas.status === 'selesai'
											? 'line-through text-muted-foreground'
											: ''}"
									>
										{tugas.judulTugas}
									</h3>
									<Badge variant="outline" class={priorityBadge.class}>
										{priorityBadge.label}
									</Badge>
								</div>

								{#if tugas.deskripsi}
									<p class="text-sm text-muted-foreground">{tugas.deskripsi}</p>
								{/if}

								<div class="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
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
								<Button variant="outline" size="sm" class="text-xs" href="/tugas/{tugas.id}">
									{getStatusLabel(tugas.status)}
								</Button>

								<DropdownMenu.Root>
									<DropdownMenu.Trigger>
										<Button variant="ghost" size="icon" class="h-8 w-8">
											<MoreVertical class="h-4 w-4" />
										</Button>
									</DropdownMenu.Trigger>
									<DropdownMenu.Content>
										<DropdownMenu.Item onclick={() => goto(`/tugas/${tugas.id}`)}
											>Lihat Detail</DropdownMenu.Item
										>
										<DropdownMenu.Separator />
										<DropdownMenu.Item class="text-destructive">Hapus</DropdownMenu.Item>
									</DropdownMenu.Content>
								</DropdownMenu.Root>
							</div>
						</div>
					</div>
				</div>
			</Card.Root>
		{:else}
			<Card.Root class="glass border-border/50 p-8 text-center">
				<div class="flex flex-col items-center gap-4">
					<FileText class="h-12 w-12 text-muted-foreground" />
					<div>
						<h3 class="font-medium">Tidak ada tugas</h3>
						<p class="text-sm text-muted-foreground">Tambahkan tugas baru untuk mulai</p>
					</div>
					<Button class="gradient-primary gap-2" href="/tugas/tambah">
						<Plus class="h-4 w-4" />
						Tambah Tugas
					</Button>
				</div>
			</Card.Root>
		{/each}
	</div>
</div>
