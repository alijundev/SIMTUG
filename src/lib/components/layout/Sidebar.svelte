<script lang="ts">
	import { page } from '$app/state';
	import { Home, ListTodo, BookOpen, Calendar, Plus, LogOut } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Avatar from '$lib/components/ui/avatar';
	import { Separator } from '$lib/components/ui/separator';

	const navItems = [
		{ href: '/dashboard', label: 'Beranda', icon: Home },
		{ href: '/tugas', label: 'Tugas', icon: ListTodo },
		{ href: '/matkul', label: 'Matkul', icon: BookOpen },
		{ href: '/kalender', label: 'Kalender', icon: Calendar }
	];

	function isActive(href: string): boolean {
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}

	// Get user initials from name
	function getInitials(nama: string): string {
		return nama
			.split(' ')
			.map((n) => n[0])
			.join('')
			.toUpperCase()
			.slice(0, 2);
	}

	// Get user data from page data
	const user = $derived(page.data.user);
</script>

<aside
	class="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar lg:flex"
>
	<!-- Logo -->
	<div class="flex h-16 items-center gap-3 px-6">
		<div class="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
			<ListTodo class="h-5 w-5 text-white" />
		</div>
		<span class="text-xl font-bold text-gradient">SIMTUG</span>
	</div>

	<Separator class="opacity-50" />

	<!-- Navigation -->
	<nav class="flex-1 space-y-1 p-4">
		{#each navItems as item}
			{@const Icon = item.icon}
			<a
				href={item.href}
				class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 {isActive(
					item.href
				)
					? 'bg-sidebar-accent text-sidebar-primary'
					: 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'}"
			>
				<Icon class="h-5 w-5" />
				{item.label}
			</a>
		{/each}
	</nav>

	<!-- Add Task Button -->
	<div class="p-4">
		<Button class="w-full gap-2 gradient-primary hover:opacity-90" size="lg" href="/tugas/tambah">
			<Plus class="h-5 w-5" />
			Tambah Tugas
		</Button>
	</div>

	<Separator class="opacity-50" />

	<!-- User Profile -->
	<div class="p-4">
		{#if user}
			<div class="flex items-center gap-3 rounded-lg p-2">
				<Avatar.Root class="h-9 w-9">
					<Avatar.Fallback class="bg-primary/20 text-primary">{getInitials(user.namaLengkap)}</Avatar.Fallback>
				</Avatar.Root>
				<div class="flex-1 overflow-hidden">
					<p class="truncate text-sm font-medium">{user.namaLengkap}</p>
					<p class="truncate text-xs text-muted-foreground">{user.email}</p>
				</div>
			</div>
			<form method="POST" action="/api/auth/logout" class="mt-2">
				<Button type="submit" variant="ghost" size="sm" class="w-full justify-start gap-2 text-muted-foreground hover:text-destructive">
					<LogOut class="h-4 w-4" />
					Keluar
				</Button>
			</form>
		{:else}
			<Button variant="outline" href="/login" class="w-full">Masuk</Button>
		{/if}
	</div>
</aside>
