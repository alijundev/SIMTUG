<script lang="ts">
	import { enhance } from '$app/forms';
	import { ArrowLeft, Calendar, BookOpen, Flag, FileText, Clock, AlertCircle } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Card from '$lib/components/ui/card';
	import * as Select from '$lib/components/ui/select';
	import * as Popover from '$lib/components/ui/popover';
	import { Calendar as CalendarComponent } from '$lib/components/ui/calendar';
	import { DateFormatter, getLocalTimeZone, today, type DateValue } from '@internationalized/date';

	let { data, form } = $props();

	// Form state
	let title = $state('');
	let description = $state('');
	let courseId = $state('');
	let selectedDate = $state<DateValue | undefined>(undefined);
	let selectedTime = $state('23:59');
	let priority = $state('medium');
	let isLoading = $state(false);
	let calendarOpen = $state(false);

	// Date formatter for display
	const df = new DateFormatter('id-ID', {
		dateStyle: 'long'
	});

	// Get mataKuliah from server data
	const mataKuliahOptions = $derived(
		data.mataKuliah.map((mk) => ({ value: String(mk.id), label: mk.namaMatkul }))
	);

	const priorities = [
		{ value: 'high', label: 'Tinggi', color: 'bg-priority-high' },
		{ value: 'medium', label: 'Sedang', color: 'bg-priority-medium' },
		{ value: 'low', label: 'Rendah', color: 'bg-priority-low' }
	];

	const timePresets = [
		{ value: '08:00', label: '08:00' },
		{ value: '12:00', label: '12:00' },
		{ value: '18:00', label: '18:00' },
		{ value: '23:59', label: '23:59' }
	];

	const isFormValid = $derived(title.trim() && courseId && selectedDate);

	// Combined deadline string for display
	const deadlineDisplay = $derived(
		selectedDate ? `${df.format(selectedDate.toDate(getLocalTimeZone()))}, ${selectedTime}` : ''
	);

	// Formatted date string for form submission (YYYY-MM-DD)
	const deadlineValue = $derived(
		selectedDate
			? `${selectedDate.year}-${String(selectedDate.month).padStart(2, '0')}-${String(selectedDate.day).padStart(2, '0')}`
			: ''
	);

	function handleDateSelect(date: DateValue | undefined) {
		selectedDate = date;
		calendarOpen = false;
	}
</script>

<svelte:head>
	<title>Tambah Tugas - SIMTUG</title>
</svelte:head>

<div class="mx-auto max-w-2xl space-y-6">
	<!-- Header -->
	<div class="flex items-center gap-4">
		<Button variant="ghost" size="icon" href="/tugas">
			<ArrowLeft class="h-5 w-5" />
		</Button>
		<div>
			<h1 class="text-2xl font-bold">Tambah Tugas Baru</h1>
			<p class="text-muted-foreground">Isi detail tugas yang ingin ditambahkan</p>
		</div>
	</div>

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

			<!-- No courses warning -->
			{#if mataKuliahOptions.length === 0}
				<div class="mb-4 flex items-center gap-2 rounded-lg bg-warning/10 p-3 text-sm text-warning">
					<AlertCircle class="h-4 w-4" />
					Belum ada mata kuliah. <a href="/matkul/tambah" class="underline">Tambah matkul dulu</a>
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
				<!-- Hidden inputs -->
				<input type="hidden" name="deadline" value={deadlineValue} />
				<input type="hidden" name="time" value={selectedTime} />
				<input type="hidden" name="priority" value={priority} />
				<input type="hidden" name="courseId" value={courseId} />

				<!-- Title -->
				<div class="space-y-2">
					<Label for="title" class="flex items-center gap-2">
						<FileText class="h-4 w-4 text-muted-foreground" />
						Judul Tugas *
					</Label>
					<Input
						id="title"
						name="title"
						placeholder="Contoh: ERD Perpustakaan"
						bind:value={title}
						required
					/>
				</div>

				<!-- Course Selection -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<BookOpen class="h-4 w-4 text-muted-foreground" />
						Mata Kuliah *
					</Label>
					<Select.Root type="single" bind:value={courseId}>
						<Select.Trigger class="w-full">
							{#if courseId}
								{mataKuliahOptions.find((c) => c.value === courseId)?.label}
							{:else}
								<span class="text-muted-foreground">Pilih Mata Kuliah</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							{#each mataKuliahOptions as mk}
								<Select.Item value={mk.value}>{mk.label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>

				<!-- Description -->
				<div class="space-y-2">
					<Label for="description">Deskripsi (Opsional)</Label>
					<Textarea
						id="description"
						name="description"
						placeholder="Tulis catatan tambahan untuk tugas ini..."
						rows={4}
						bind:value={description}
					/>
				</div>

				<!-- Deadline -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<Calendar class="h-4 w-4 text-muted-foreground" />
						Deadline *
					</Label>
					<div class="flex gap-2">
						<!-- Date Picker -->
						<Popover.Root bind:open={calendarOpen}>
							<Popover.Trigger>
								<Button
									variant="outline"
									class="flex-1 justify-start text-left font-normal {!selectedDate &&
										'text-muted-foreground'}"
								>
									<Calendar class="mr-2 h-4 w-4" />
									{#if selectedDate}
										{df.format(selectedDate.toDate(getLocalTimeZone()))}
									{:else}
										Pilih Tanggal
									{/if}
								</Button>
							</Popover.Trigger>
							<Popover.Content class="w-auto p-0" align="start">
								<CalendarComponent
									type="single"
									value={selectedDate}
									onValueChange={handleDateSelect}
									minValue={today(getLocalTimeZone())}
									initialFocus
								/>
							</Popover.Content>
						</Popover.Root>

						<!-- Time Picker -->
						<Select.Root type="single" bind:value={selectedTime}>
							<Select.Trigger class="w-[120px]">
								<Clock class="mr-2 h-4 w-4" />
								{selectedTime}
							</Select.Trigger>
							<Select.Content>
								{#each timePresets as time}
									<Select.Item value={time.value}>{time.label}</Select.Item>
								{/each}
							</Select.Content>
						</Select.Root>
					</div>
					{#if selectedDate}
						<p class="text-sm text-muted-foreground">
							📅 {deadlineDisplay}
						</p>
					{/if}
				</div>

				<!-- Priority -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<Flag class="h-4 w-4 text-muted-foreground" />
						Prioritas
					</Label>
					<div class="flex gap-2">
						{#each priorities as p}
							<button
								type="button"
								onclick={() => (priority = p.value)}
								class="flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all {priority ===
								p.value
									? 'border-primary bg-primary/10 text-primary'
									: 'border-border hover:border-primary/50'}"
							>
								<span class="h-2 w-2 rounded-full {p.color}"></span>
								{p.label}
							</button>
						{/each}
					</div>
				</div>

				<!-- Buttons -->
				<div class="flex flex-col gap-3 pt-4 sm:flex-row-reverse">
					<Button
						type="submit"
						class="gradient-primary flex-1 sm:flex-initial"
						disabled={isLoading || !isFormValid || mataKuliahOptions.length === 0}
					>
						{#if isLoading}
							<span
								class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
							></span>
							Menyimpan...
						{:else}
							💾 Simpan Tugas
						{/if}
					</Button>
					<Button type="button" variant="outline" href="/tugas" class="flex-1 sm:flex-initial">
						Batal
					</Button>
				</div>
			</form>
		</Card.Content>
	</Card.Root>
</div>
