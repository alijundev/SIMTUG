<script lang="ts">
	import { enhance } from '$app/forms';
	import { ArrowLeft, BookOpen, User, Hash, AlertCircle } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import * as Card from '$lib/components/ui/card';

	let { form } = $props();

	// Form state
	let name = $state('');
	let instructor = $state('');
	let credits = $state('3');
	let color = $state('purple');
	let isLoading = $state(false);

	const colors = [
		{ value: 'purple', label: 'Ungu', class: 'bg-purple-500' },
		{ value: 'blue', label: 'Biru', class: 'bg-blue-500' },
		{ value: 'green', label: 'Hijau', class: 'bg-green-500' },
		{ value: 'yellow', label: 'Kuning', class: 'bg-yellow-500' },
		{ value: 'red', label: 'Merah', class: 'bg-red-500' },
		{ value: 'pink', label: 'Pink', class: 'bg-pink-500' },
		{ value: 'teal', label: 'Teal', class: 'bg-teal-500' },
		{ value: 'orange', label: 'Oranye', class: 'bg-orange-500' }
	];

	const creditOptions = ['1', '2', '3', '4', '5', '6'];

	const isFormValid = $derived(name.trim() && instructor.trim() && credits);
</script>

<svelte:head>
	<title>Tambah Mata Kuliah - SIMTUG</title>
</svelte:head>

<div class="mx-auto max-w-2xl space-y-6">
	<!-- Header -->
	<div class="flex items-center gap-4">
		<Button variant="ghost" size="icon" href="/matkul">
			<ArrowLeft class="h-5 w-5" />
		</Button>
		<div>
			<h1 class="text-2xl font-bold">Tambah Mata Kuliah</h1>
			<p class="text-muted-foreground">Tambahkan mata kuliah semester ini</p>
		</div>
	</div>

	<!-- Preview Card -->
	<Card.Root class="glass overflow-hidden border-border/50">
		<div class="h-2 {colors.find((c) => c.value === color)?.class || 'bg-purple-500'}"></div>
		<Card.Content class="p-4">
			<div class="flex items-center gap-4">
				<div
					class="flex h-12 w-12 items-center justify-center rounded-xl {colors.find(
						(c) => c.value === color
					)?.class || 'bg-purple-500'}/20"
				>
					<BookOpen
						class="h-6 w-6 {colors.find((c) => c.value === color)?.class.replace('bg-', 'text-') ||
							'text-purple-500'}"
					/>
				</div>
				<div class="flex-1">
					<h3 class="font-semibold">{name || 'Nama Mata Kuliah'}</h3>
					<p class="text-sm text-muted-foreground">{instructor || 'Nama Dosen'}</p>
				</div>
				<span class="rounded-lg bg-secondary px-2 py-1 text-xs font-medium">{credits} SKS</span>
			</div>
		</Card.Content>
	</Card.Root>

	<!-- Form -->
	<Card.Root class="glass border-border/50">
		<Card.Content class="p-6">
			<!-- Error Message -->
			{#if form?.error}
				<div
					class="mb-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
				>
					<AlertCircle class="h-4 w-4" />
					{form.error}
				</div>
			{/if}

			<form
				method="POST"
				use:enhance={() => {
					isLoading = true;
					return async ({ update }) => {
						await update();
						isLoading = false;
					};
				}}
				class="space-y-6"
			>
				<!-- Course Name -->
				<div class="space-y-2">
					<Label for="name" class="flex items-center gap-2">
						<BookOpen class="h-4 w-4 text-muted-foreground" />
						Nama Mata Kuliah *
					</Label>
					<Input
						id="name"
						name="name"
						placeholder="Contoh: Basis Data"
						bind:value={name}
						required
					/>
				</div>

				<!-- Instructor -->
				<div class="space-y-2">
					<Label for="instructor" class="flex items-center gap-2">
						<User class="h-4 w-4 text-muted-foreground" />
						Nama Dosen *
					</Label>
					<Input
						id="instructor"
						name="instructor"
						placeholder="Contoh: Dr. Ahmad Fauzi"
						bind:value={instructor}
						required
					/>
				</div>

				<!-- Hidden inputs for credits and color -->
				<input type="hidden" name="credits" value={credits} />
				<input type="hidden" name="color" value={color} />

				<!-- Credits -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<Hash class="h-4 w-4 text-muted-foreground" />
						Jumlah SKS *
					</Label>
					<div class="flex gap-2">
						{#each creditOptions as sks}
							<button
								type="button"
								onclick={() => (credits = sks)}
								class="flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-medium transition-all {credits ===
								sks
									? 'border-primary bg-primary/10 text-primary'
									: 'border-border hover:border-primary/50'}"
							>
								{sks}
							</button>
						{/each}
					</div>
				</div>

				<!-- Color -->
				<div class="space-y-2">
					<Label>Warna Label</Label>
					<div class="flex flex-wrap gap-2">
						{#each colors as c}
							<button
								type="button"
								onclick={() => (color = c.value)}
								class="flex h-10 w-10 items-center justify-center rounded-lg border-2 transition-all {color ===
								c.value
									? 'border-white ring-2 ring-primary ring-offset-2 ring-offset-background'
									: 'border-transparent'}"
								title={c.label}
							>
								<span class="h-6 w-6 rounded-full {c.class}"></span>
							</button>
						{/each}
					</div>
				</div>

				<!-- Buttons -->
				<div class="flex flex-col gap-3 pt-4 sm:flex-row-reverse">
					<Button
						type="submit"
						class="gradient-primary flex-1 sm:flex-initial"
						disabled={isLoading || !isFormValid}
					>
						{#if isLoading}
							<span
								class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
							></span>
							Menyimpan...
						{:else}
							💾 Simpan Matkul
						{/if}
					</Button>
					<Button type="button" variant="outline" href="/matkul" class="flex-1 sm:flex-initial">
						Batal
					</Button>
				</div>
			</form>
		</Card.Content>
	</Card.Root>
</div>
