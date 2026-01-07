<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { ListTodo, CheckCircle, Calendar, Bell, ArrowRight, Sparkles } from 'lucide-svelte';
</script>

<svelte:head>
	<title>SIMTUG - Sistem Manajemen Tugas Mahasiswa</title>
</svelte:head>

<div class="min-h-screen bg-background">
	<!-- Header/Navbar -->
	<header class="fixed inset-x-0 top-0 z-50 glass">
		<div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
			<div class="flex items-center gap-2">
				<div class="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
					<ListTodo class="h-4 w-4 text-white" />
				</div>
				<span class="text-lg font-bold text-gradient">SIMTUG</span>
			</div>

			<nav class="hidden items-center gap-6 md:flex">
				<a href="#features" class="text-sm text-muted-foreground hover:text-foreground">Fitur</a>
				<a href="#about" class="text-sm text-muted-foreground hover:text-foreground">Tentang</a>
			</nav>

			<div class="flex items-center gap-3">
				<Button variant="ghost" size="sm" href="/login">Masuk</Button>
				<Button size="sm" class="gradient-primary hover:opacity-90" href="/register">
					Daftar Sekarang
					<ArrowRight class="ml-1 h-4 w-4" />
				</Button>
			</div>
		</div>
	</header>

	<!-- Hero Section -->
	<section
		class="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-16"
	>
		<!-- Background Gradient -->
		<div
			class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"
		></div>

		<!-- Floating Shapes -->
		<div class="absolute left-10 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
		<div class="absolute bottom-1/4 right-10 h-80 w-80 rounded-full bg-info/10 blur-3xl"></div>

		<div class="relative z-10 mx-auto max-w-4xl text-center">
			<div
				class="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary"
			>
				<Sparkles class="h-4 w-4" />
				<span>Solusi Manajemen Tugas Mahasiswa</span>
			</div>

			<h1 class="mb-6 text-4xl font-extrabold leading-tight tracking-tight lg:text-6xl">
				Kelola Tugas Kuliahmu
				<br />
				<span class="text-gradient">Dengan Lebih Cerdas</span>
			</h1>

			<p class="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground lg:text-xl">
				Tidak perlu lagi bingung mengatur deadline dan prioritas tugas. SIMTUG membantu kamu fokus
				pada yang penting dan selesaikan tugas tepat waktu.
			</p>

			<div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
				<Button size="lg" class="gradient-primary text-lg hover:opacity-90" href="/register">
					🚀 Mulai Gratis
				</Button>
				<Button variant="outline" size="lg" class="text-lg" href="/dashboard">Lihat Demo →</Button>
			</div>

			<!-- Stats -->
			<div class="mt-16 grid grid-cols-3 gap-8">
				<div class="text-center">
					<p class="text-3xl font-bold text-gradient lg:text-4xl">100%</p>
					<p class="text-sm text-muted-foreground">Gratis</p>
				</div>
				<div class="text-center">
					<p class="text-3xl font-bold text-gradient lg:text-4xl">∞</p>
					<p class="text-sm text-muted-foreground">Tugas</p>
				</div>
				<div class="text-center">
					<p class="text-3xl font-bold text-gradient lg:text-4xl">24/7</p>
					<p class="text-sm text-muted-foreground">Akses</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section id="features" class="px-4 py-20">
		<div class="mx-auto max-w-6xl">
			<div class="mb-12 text-center">
				<h2 class="mb-4 text-3xl font-bold lg:text-4xl">Fitur Unggulan</h2>
				<p class="text-muted-foreground">Semua yang kamu butuhkan untuk mengelola tugas kuliah</p>
			</div>

			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				<!-- Feature Card 1 -->
				<div class="glass rounded-2xl p-6 transition-all hover:glow-primary">
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary"
					>
						<ListTodo class="h-6 w-6" />
					</div>
					<h3 class="mb-2 text-lg font-semibold">Dashboard Informatif</h3>
					<p class="text-sm text-muted-foreground">
						Lihat semua tugas, deadline, dan prioritas dalam satu tampilan yang mudah dipahami.
					</p>
				</div>

				<!-- Feature Card 2 -->
				<div class="glass rounded-2xl p-6 transition-all hover:glow-primary">
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-warning/20 text-warning"
					>
						<Calendar class="h-6 w-6" />
					</div>
					<h3 class="mb-2 text-lg font-semibold">Sistem Prioritas</h3>
					<p class="text-sm text-muted-foreground">
						Tandai tugas dengan level prioritas dan SIMTUG akan mengurutkan berdasarkan urgensi.
					</p>
				</div>

				<!-- Feature Card 3 -->
				<div class="glass rounded-2xl p-6 transition-all hover:glow-primary">
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-success/20 text-success"
					>
						<CheckCircle class="h-6 w-6" />
					</div>
					<h3 class="mb-2 text-lg font-semibold">Tracking Progress</h3>
					<p class="text-sm text-muted-foreground">
						Pantau progress setiap tugas dari awal hingga selesai dengan status yang jelas.
					</p>
				</div>

				<!-- Feature Card 4 -->
				<div class="glass rounded-2xl p-6 transition-all hover:glow-primary">
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-info/20 text-info"
					>
						<Bell class="h-6 w-6" />
					</div>
					<h3 class="mb-2 text-lg font-semibold">Notifikasi Deadline</h3>
					<p class="text-sm text-muted-foreground">
						Dapatkan pengingat sebelum deadline agar tidak ada tugas yang terlewat.
					</p>
				</div>

				<!-- Feature Card 5 -->
				<div class="glass rounded-2xl p-6 transition-all hover:glow-primary">
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/20 text-destructive"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-6 w-6"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path
								d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
							/>
						</svg>
					</div>
					<h3 class="mb-2 text-lg font-semibold">Manajemen Matkul</h3>
					<p class="text-sm text-muted-foreground">
						Kelompokkan tugas berdasarkan mata kuliah untuk organisasi yang lebih baik.
					</p>
				</div>

				<!-- Feature Card 6 -->
				<div class="glass rounded-2xl p-6 transition-all hover:glow-primary">
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-6 w-6"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path
								d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
							/>
						</svg>
					</div>
					<h3 class="mb-2 text-lg font-semibold">Data Aman</h3>
					<p class="text-sm text-muted-foreground">
						Data tugasmu aman dengan sistem autentikasi yang kuat dan enkripsi modern.
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- CTA Section -->
	<section class="px-4 py-20">
		<div class="mx-auto max-w-4xl">
			<div class="glass glow-primary rounded-3xl p-8 text-center lg:p-12">
				<h2 class="mb-4 text-2xl font-bold lg:text-3xl">Siap Kelola Tugasmu Lebih Baik?</h2>
				<p class="mb-8 text-muted-foreground">
					Bergabung sekarang dan rasakan kemudahan mengelola tugas kuliah.
				</p>
				<Button size="lg" class="gradient-primary text-lg hover:opacity-90" href="/register">
					Daftar Sekarang - Gratis!
				</Button>
			</div>
		</div>
	</section>

	<!-- Footer -->
	<footer class="border-t border-border/50 px-4 py-8">
		<div class="mx-auto max-w-6xl text-center text-sm text-muted-foreground">
			<p>© 2024 SIMTUG - Sistem Manajemen Tugas Mahasiswa</p>
			<p class="mt-1">Dibuat dengan ❤️ untuk Mahasiswa Indonesia</p>
		</div>
	</footer>
</div>
