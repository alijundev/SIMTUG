<script lang="ts">
	import { enhance } from '$app/forms';
	import { ArrowLeft, Clock, BookOpen, User, Trash2, CheckCircle } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Card from '$lib/components/ui/card';
	import { Separator } from '$lib/components/ui/separator';
	import * as Select from '$lib/components/ui/select';

	let { data } = $props();

	// Local state for immediate UI feedback
	let status = $state(data.tugas.status);
	let isUpdating = $state(false);
	let isDeleting = $state(false);

	const statusOptions = [
		{ value: 'belum-mulai', label: 'Belum Mulai' },
		{ value: 'dikerjakan', label: 'Dikerjakan' },
		{ value: 'selesai', label: 'Selesai' }
	];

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

<svelte:head>
	<title>{data.tugas.judulTugas} - SIMTUG</title>
</svelte:head>

<div class="mx-auto max-w-3xl space-y-6">
	<!-- Header -->
	<div class="flex items-start justify-between gap-4">
		<div class="flex items-start gap-4">
			<Button variant="ghost" size="icon" href="/tugas" class="mt-1">
				<ArrowLeft class="h-5 w-5" />
			</Button>
			<div class="space-y-2">
				<div class="flex flex-wrap items-center gap-2">
					<h1 class="text-2xl font-bold">{data.tugas.judulTugas}</h1>
					<Badge variant="outline" class={getPriorityBadge(data.tugas.prioritas).class}>
						{getPriorityBadge(data.tugas.prioritas).label}
					</Badge>
				</div>
				<p class="text-muted-foreground">{data.tugas.mataKuliah}</p>
			</div>
		</div>

		<div class="flex gap-2">
			<form
				method="POST"
				action="?/delete"
				use:enhance={() => {
					isDeleting = true;
					return async ({ update }) => {
						await update();
						isDeleting = false;
					};
				}}
			>
				<Button
					type="submit"
					variant="outline"
					size="icon"
					class="text-destructive hover:text-destructive"
					disabled={isDeleting}
				>
					<Trash2 class="h-4 w-4" />
				</Button>
			</form>
		</div>
	</div>

	<!-- Status Card -->
	<Card.Root class="glass border-border/50">
		<Card.Content class="p-6">
			<form
				method="POST"
				action="?/update"
				use:enhance={() => {
					isUpdating = true;
					return async ({ update }) => {
						await update();
						isUpdating = false;
					};
				}}
			>
				<input type="hidden" name="status" value={status} />

				<div class="space-y-4">
					<div class="space-y-3">
						<span class="text-sm font-medium text-muted-foreground">Status</span>
						<Select.Root
							type="single"
							bind:value={status}
							onValueChange={(val) => {
								status = val;
							}}
						>
							<Select.Trigger class="w-full">
								{statusOptions.find((s) => s.value === status)?.label}
							</Select.Trigger>
							<Select.Content>
								{#each statusOptions as s}
									<Select.Item value={s.value}>{s.label}</Select.Item>
								{/each}
							</Select.Content>
						</Select.Root>
					</div>

					{#if status === 'selesai'}
						<div class="flex items-center gap-2 rounded-lg bg-success/10 p-3 text-success">
							<CheckCircle class="h-5 w-5" />
							<span class="text-sm font-medium">Tugas sudah selesai!</span>
						</div>
					{/if}

					<div class="flex justify-end">
						<Button type="submit" size="sm" disabled={isUpdating}>
							{isUpdating ? 'Menyimpan...' : 'Simpan Perubahan'}
						</Button>
					</div>
				</div>
			</form>
		</Card.Content>
	</Card.Root>

	<!-- Details Card -->
	<Card.Root class="glass border-border/50">
		<Card.Header>
			<Card.Title>Detail Tugas</Card.Title>
		</Card.Header>
		<Card.Content class="space-y-4">
			<!-- Description -->
			{#if data.tugas.deskripsi}
				<div class="space-y-2">
					<h3 class="text-sm font-medium text-muted-foreground">Deskripsi</h3>
					<p class="text-sm leading-relaxed">{data.tugas.deskripsi}</p>
				</div>
				<Separator />
			{/if}

			<!-- Info Grid -->
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="flex items-center gap-3">
					<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
						<BookOpen class="h-5 w-5 text-primary" />
					</div>
					<div>
						<p class="text-xs text-muted-foreground">Mata Kuliah</p>
						<p class="text-sm font-medium">{data.tugas.mataKuliah}</p>
					</div>
				</div>

				<div class="flex items-center gap-3">
					<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
						<User class="h-5 w-5 text-info" />
					</div>
					<div>
						<p class="text-xs text-muted-foreground">Dosen</p>
						<p class="text-sm font-medium">{data.tugas.namaDosen}</p>
					</div>
				</div>

				<div class="flex items-center gap-3">
					<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
						<Clock class="h-5 w-5 text-warning" />
					</div>
					<div>
						<p class="text-xs text-muted-foreground">Tenggat Waktu</p>
						<p class="text-sm font-medium">{data.tugas.tenggatFormatted}</p>
					</div>
				</div>
			</div>
		</Card.Content>
	</Card.Root>

	<!-- Action Buttons -->
	<div class="flex flex-col gap-3 sm:flex-row sm:justify-between">
		<Button variant="outline" href="/tugas">
			<ArrowLeft class="mr-2 h-4 w-4" />
			Kembali ke Daftar
		</Button>

		{#if status !== 'selesai'}
			<form
				method="POST"
				action="?/update"
				use:enhance={() => {
					status = 'selesai';
					return async ({ update }) => {
						await update();
					};
				}}
			>
				<input type="hidden" name="status" value="selesai" />
				<Button type="submit" class="gradient-primary">
					<CheckCircle class="mr-2 h-4 w-4" />
					Tandai Selesai
				</Button>
			</form>
		{/if}
	</div>
</div>
