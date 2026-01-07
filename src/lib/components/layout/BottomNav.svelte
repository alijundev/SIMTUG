<script lang="ts">
	import { page } from '$app/state';
	import { Home, ListTodo, BookOpen, Plus, User } from 'lucide-svelte';

	const navItems = [
		{ href: '/dashboard', label: 'Beranda', icon: Home },
		{ href: '/tugas', label: 'Tugas', icon: ListTodo },
		{ href: '/matkul', label: 'Matkul', icon: BookOpen },
		{ href: '/profil', label: 'Profil', icon: User }
	];

	function isActive(href: string): boolean {
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}
</script>

<nav class="fixed inset-x-0 bottom-0 z-50 glass border-t border-border safe-area-bottom lg:hidden">
	<div class="flex h-16 items-center justify-around px-2">
		{#each navItems as item, index}
			{@const Icon = item.icon}
			{#if index === 2}
				<!-- Center Add Button -->
				<a
					href="/tugas/tambah"
					class="flex h-14 w-14 -translate-y-4 items-center justify-center rounded-full gradient-primary shadow-lg glow-primary transition-transform hover:scale-105 active:scale-95"
				>
					<Plus class="h-6 w-6 text-white" />
				</a>
			{/if}
			<a
				href={item.href}
				class="flex min-w-[64px] flex-col items-center gap-1 px-3 py-2 {isActive(item.href)
					? 'text-primary'
					: 'text-muted-foreground'}"
			>
				<Icon class="h-5 w-5" />
				<span class="text-[10px] font-medium">{item.label}</span>
			</a>
		{/each}
	</div>
</nav>

<style>
	.safe-area-bottom {
		padding-bottom: env(safe-area-inset-bottom, 0);
	}
</style>
