<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>SIMTUG - Sistem Manajemen Tugas Mahasiswa</title>
	<meta name="description" content="Kelola tugas kuliahmu dengan lebih cerdas" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{@render children()}
