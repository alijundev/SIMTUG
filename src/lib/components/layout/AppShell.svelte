<script lang="ts">
	import type { Snippet } from 'svelte';
	import Sidebar from './Sidebar.svelte';
	import BottomNav from './BottomNav.svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="min-h-screen bg-background">
	<!-- Desktop Sidebar -->
	<Sidebar />

	<!-- Mobile Bottom Nav -->
	<BottomNav />

	<!-- Main Content Area -->
	<main class="min-h-screen pb-20 lg:ml-64 lg:pb-0">
		<div class="mx-auto max-w-7xl p-4 lg:p-6">
			{@render children()}
		</div>
	</main>
</div>
