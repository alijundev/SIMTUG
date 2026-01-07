<script lang="ts">
	import {
		ChevronLeft,
		ChevronRight,
		Clock,
		BookOpen,
		Calendar as CalendarIcon
	} from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';

	// Get data from server
	let { data } = $props();

	// Current date state
	let currentDate = $state(new Date());
	let currentMonth = $derived(currentDate.getMonth());
	let currentYear = $derived(currentDate.getFullYear());

	// Month names in Indonesian
	const monthNames = [
		'Januari',
		'Februari',
		'Maret',
		'April',
		'Mei',
		'Juni',
		'Juli',
		'Agustus',
		'September',
		'Oktober',
		'November',
		'Desember'
	];

	const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

	// Get calendar days
	function getCalendarDays() {
		const firstDay = new Date(currentYear, currentMonth, 1);
		const lastDay = new Date(currentYear, currentMonth + 1, 0);
		const startPadding = firstDay.getDay();
		const daysInMonth = lastDay.getDate();

		const days: { date: number; currentMonth: boolean; dateStr: string }[] = [];

		// Previous month padding
		const prevMonthLast = new Date(currentYear, currentMonth, 0).getDate();
		for (let i = startPadding - 1; i >= 0; i--) {
			const date = prevMonthLast - i;
			const month = currentMonth === 0 ? 11 : currentMonth - 1;
			const year = currentMonth === 0 ? currentYear - 1 : currentYear;
			days.push({
				date,
				currentMonth: false,
				dateStr: `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`
			});
		}

		// Current month days
		for (let i = 1; i <= daysInMonth; i++) {
			days.push({
				date: i,
				currentMonth: true,
				dateStr: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`
			});
		}

		// Next month padding
		const remaining = 42 - days.length;
		for (let i = 1; i <= remaining; i++) {
			const month = currentMonth === 11 ? 0 : currentMonth + 1;
			const year = currentMonth === 11 ? currentYear + 1 : currentYear;
			days.push({
				date: i,
				currentMonth: false,
				dateStr: `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`
			});
		}

		return days;
	}

	function getTugasForDate(dateStr: string) {
		return data.tugas.filter((t) => t.tenggatDate === dateStr);
	}

	function isToday(dateStr: string) {
		const today = new Date();
		const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
		return dateStr === todayStr;
	}

	function prevMonth() {
		currentDate = new Date(currentYear, currentMonth - 1, 1);
	}

	function nextMonth() {
		currentDate = new Date(currentYear, currentMonth + 1, 1);
	}

	function goToToday() {
		currentDate = new Date();
	}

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

	const calendarDays = $derived(getCalendarDays());

	// Selected date for mobile view
	let selectedDate = $state<string | null>(null);
	const selectedDateTugas = $derived(selectedDate ? getTugasForDate(selectedDate) : []);

	// Upcoming tugas (not completed, sorted by deadline)
	const upcomingTugas = $derived(
		data.tugas
			.filter((t) => t.status !== 'selesai')
			.sort((a, b) => new Date(a.tenggatWaktu).getTime() - new Date(b.tenggatWaktu).getTime())
			.slice(0, 5)
	);
</script>

<svelte:head>
	<title>Kalender - SIMTUG</title>
</svelte:head>

<div class="space-y-6">
	<!-- Header -->
	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold">📅 Kalender</h1>
			<p class="text-muted-foreground">Lihat jadwal deadline tugas</p>
		</div>
		<Button variant="outline" onclick={goToToday}>Hari Ini</Button>
	</div>

	<!-- Calendar Card -->
	<Card.Root class="glass border-border/50">
		<Card.Header>
			<div class="flex items-center justify-between">
				<Button variant="ghost" size="icon" onclick={prevMonth}>
					<ChevronLeft class="h-5 w-5" />
				</Button>
				<h2 class="text-lg font-semibold">
					{monthNames[currentMonth]}
					{currentYear}
				</h2>
				<Button variant="ghost" size="icon" onclick={nextMonth}>
					<ChevronRight class="h-5 w-5" />
				</Button>
			</div>
		</Card.Header>
		<Card.Content>
			<!-- Day Headers -->
			<div class="mb-2 grid grid-cols-7 gap-1">
				{#each dayNames as day}
					<div class="py-2 text-center text-xs font-medium text-muted-foreground">
						{day}
					</div>
				{/each}
			</div>

			<!-- Calendar Grid -->
			<div class="grid grid-cols-7 gap-1">
				{#each calendarDays as day}
					{@const dayTugas = getTugasForDate(day.dateStr)}
					{@const today = isToday(day.dateStr)}
					<button
						onclick={() => (selectedDate = day.dateStr)}
						class="group relative flex min-h-[60px] flex-col items-center rounded-lg p-1 transition-all hover:bg-secondary sm:min-h-[80px] sm:items-start sm:p-2 {day.currentMonth
							? ''
							: 'opacity-40'} {today ? 'bg-primary/10 ring-1 ring-primary' : ''} {selectedDate ===
						day.dateStr
							? 'bg-secondary ring-1 ring-primary'
							: ''}"
					>
						<span class="text-sm font-medium {today ? 'text-primary' : ''}">{day.date}</span>

						<!-- Task Indicators (Desktop) -->
						<div class="mt-1 hidden w-full flex-col gap-1 sm:flex">
							{#each dayTugas.slice(0, 2) as tugas}
								<div
									class="flex items-center gap-1 truncate rounded bg-secondary/50 px-1 py-0.5 text-[10px]"
								>
									<span
										class="h-1.5 w-1.5 shrink-0 rounded-full {getPriorityColor(tugas.prioritas)}"
									></span>
									<span class="truncate">{tugas.judulTugas}</span>
								</div>
							{/each}
							{#if dayTugas.length > 2}
								<span class="text-[10px] text-muted-foreground">+{dayTugas.length - 2} lagi</span>
							{/if}
						</div>

						<!-- Task Dots (Mobile) -->
						{#if dayTugas.length > 0}
							<div class="mt-1 flex gap-0.5 sm:hidden">
								{#each dayTugas.slice(0, 3) as tugas}
									<span class="h-1.5 w-1.5 rounded-full {getPriorityColor(tugas.prioritas)}"></span>
								{/each}
							</div>
						{/if}
					</button>
				{/each}
			</div>
		</Card.Content>
	</Card.Root>

	<!-- Selected Date Tasks (Mobile Friendly) -->
	{#if selectedDate}
		<Card.Root class="glass border-border/50">
			<Card.Header>
				<Card.Title class="text-base">
					Tugas pada {new Date(selectedDate).toLocaleDateString('id-ID', {
						weekday: 'long',
						day: 'numeric',
						month: 'long'
					})}
				</Card.Title>
			</Card.Header>
			<Card.Content>
				{#if selectedDateTugas.length > 0}
					<div class="space-y-3">
						{#each selectedDateTugas as tugas}
							<a
								href="/tugas/{tugas.id}"
								class="flex items-center gap-3 rounded-lg bg-secondary/50 p-3 transition-colors hover:bg-secondary"
							>
								<span class="h-3 w-3 rounded-full {getPriorityColor(tugas.prioritas)}"></span>
								<div class="flex-1">
									<p class="font-medium">{tugas.judulTugas}</p>
									<p class="flex items-center gap-1 text-sm text-muted-foreground">
										<BookOpen class="h-3 w-3" />
										{tugas.mataKuliah}
									</p>
								</div>
								<div class="text-right text-xs text-muted-foreground">
									{tugas.tenggatTime}
								</div>
								<ChevronRight class="h-4 w-4 text-muted-foreground" />
							</a>
						{/each}
					</div>
				{:else}
					<p class="py-4 text-center text-muted-foreground">Tidak ada tugas pada tanggal ini</p>
				{/if}
			</Card.Content>
		</Card.Root>
	{/if}

	<!-- Upcoming Deadlines -->
	<Card.Root class="glass border-border/50">
		<Card.Header>
			<Card.Title>Deadline Mendatang</Card.Title>
		</Card.Header>
		<Card.Content>
			{#if upcomingTugas.length > 0}
				<div class="space-y-3">
					{#each upcomingTugas as tugas}
						<a
							href="/tugas/{tugas.id}"
							class="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary"
						>
							<span class="h-3 w-3 rounded-full {getPriorityColor(tugas.prioritas)}"></span>
							<div class="flex-1">
								<p class="font-medium">{tugas.judulTugas}</p>
								<p class="text-sm text-muted-foreground">{tugas.mataKuliah}</p>
							</div>
							<div class="text-right">
								<p class="text-sm font-medium">
									{new Date(tugas.tenggatWaktu).toLocaleDateString('id-ID', {
										day: 'numeric',
										month: 'short'
									})}
								</p>
								<p class="flex items-center gap-1 text-xs text-muted-foreground">
									<Clock class="h-3 w-3" />
									{tugas.tenggatTime}
								</p>
							</div>
						</a>
					{/each}
				</div>
			{:else}
				<div class="flex flex-col items-center gap-4 py-8 text-center">
					<CalendarIcon class="h-12 w-12 text-muted-foreground" />
					<div>
						<p class="font-medium">Tidak ada deadline mendatang</p>
						<p class="text-sm text-muted-foreground">Semua tugas sudah selesai!</p>
					</div>
				</div>
			{/if}
		</Card.Content>
	</Card.Root>
</div>
