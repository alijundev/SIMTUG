<script lang="ts">
	import { Plus, MoreVertical, Users, BookOpen } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import { Badge } from '$lib/components/ui/badge';

	// Get data from server
	let { data } = $props();

	const totalSks = $derived(data.mataKuliah.reduce((sum, mk) => sum + mk.sks, 0));
</script>

<svelte:head>
	<title>Mata Kuliah - SIMTUG</title>
</svelte:head>

<div class="space-y-6">
	<!-- Header -->
	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold">📚 Mata Kuliah</h1>
			<p class="text-muted-foreground">
				{data.mataKuliah.length} Mata Kuliah · {totalSks} SKS Total
			</p>
		</div>
		<Button class="gradient-primary gap-2" href="/matkul/tambah">
			<Plus class="h-4 w-4" />
			Tambah Matkul
		</Button>
	</div>

	<!-- Course Grid -->
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
		{#each data.mataKuliah as mk}
			<Card.Root
				class="glass group overflow-hidden border-border/50 transition-all hover:border-primary/30 hover:glow-primary"
			>
				<!-- Color Header -->
				<div class="h-2 bg-primary"></div>

				<Card.Content class="p-4">
					<div class="flex items-start justify-between">
						<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
							<BookOpen class="h-6 w-6 text-primary" />
						</div>

						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								<Button
									variant="ghost"
									size="icon"
									class="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
								>
									<MoreVertical class="h-4 w-4" />
								</Button>
							</DropdownMenu.Trigger>
							<DropdownMenu.Content>
								<DropdownMenu.Item>Edit</DropdownMenu.Item>
								<DropdownMenu.Item>Lihat Tugas</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item class="text-destructive">Hapus</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</div>

					<div class="mt-4 space-y-3">
						<div>
							<h3 class="font-semibold leading-tight">{mk.namaMatkul}</h3>
							<p class="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
								<Users class="h-3.5 w-3.5" />
								{mk.namaDosen}
							</p>
						</div>

						<Badge variant="secondary" class="text-xs">
							{mk.sks} SKS
						</Badge>

						<div class="flex items-center justify-between border-t border-border/50 pt-3 text-sm">
							<span class="text-muted-foreground">
								<span class="font-medium text-warning">{mk.tugasAktif}</span> Aktif
							</span>
							<span class="text-muted-foreground">
								<span class="font-medium text-success">{mk.tugasSelesai}</span> Selesai
							</span>
						</div>
					</div>
				</Card.Content>
			</Card.Root>
		{:else}
			<!-- Empty State -->
			<div class="col-span-full">
				<Card.Root class="glass border-border/50 p-8 text-center">
					<div class="flex flex-col items-center gap-4">
						<BookOpen class="h-12 w-12 text-muted-foreground" />
						<div>
							<h3 class="font-medium">Belum ada mata kuliah</h3>
							<p class="text-sm text-muted-foreground">Tambahkan mata kuliah terlebih dahulu</p>
						</div>
						<Button class="gradient-primary gap-2" href="/matkul/tambah">
							<Plus class="h-4 w-4" />
							Tambah Matkul
						</Button>
					</div>
				</Card.Root>
			</div>
		{/each}
	</div>
</div>
