<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import * as Card from '$lib/components/ui/card';
	import { ListTodo, User, Mail, Lock, Eye, EyeOff, Check, X, AlertCircle } from 'lucide-svelte';

	let { form } = $props();

	let showPassword = $state(false);
	let password = $state('');
	let confirmPassword = $state('');
	let isLoading = $state(false);

	// Password validation
	const passwordRules = $derived([
		{ label: 'Minimal 8 karakter', valid: password.length >= 8 },
		{ label: 'Mengandung huruf besar', valid: /[A-Z]/.test(password) },
		{ label: 'Mengandung angka', valid: /[0-9]/.test(password) }
	]);

	const passwordsMatch = $derived(password === confirmPassword && confirmPassword.length > 0);
	const allRulesValid = $derived(passwordRules.every((r) => r.valid));

	function togglePassword() {
		showPassword = !showPassword;
	}
</script>

<svelte:head>
	<title>Daftar - SIMTUG</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center px-4 py-12">
	<!-- Background -->
	<div
		class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"
	></div>

	<Card.Root class="relative z-10 w-full max-w-md glass border-border/50">
		<Card.Header class="space-y-4 text-center">
			<!-- Logo -->
			<a href="/" class="mx-auto flex items-center justify-center gap-2">
				<div class="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
					<ListTodo class="h-5 w-5 text-white" />
				</div>
				<span class="text-xl font-bold text-gradient">SIMTUG</span>
			</a>

			<div>
				<Card.Title class="text-2xl">Buat Akun Baru</Card.Title>
				<Card.Description>Mulai kelola tugas kuliahmu dengan lebih baik</Card.Description>
			</div>
		</Card.Header>

		<Card.Content>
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
				class="space-y-4"
			>
				<!-- Name -->
				<div class="space-y-2">
					<Label for="name">Nama Lengkap</Label>
					<div class="relative">
						<User class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							id="name"
							name="name"
							type="text"
							placeholder="Nama kamu"
							class="pl-10"
							value={form?.name ?? ''}
							required
						/>
					</div>
				</div>

				<!-- Email -->
				<div class="space-y-2">
					<Label for="email">Email</Label>
					<div class="relative">
						<Mail class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							id="email"
							name="email"
							type="email"
							placeholder="nama@email.com"
							class="pl-10"
							value={form?.email ?? ''}
							required
						/>
					</div>
				</div>

				<!-- Password -->
				<div class="space-y-2">
					<Label for="password">Password</Label>
					<div class="relative">
						<Lock class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							id="password"
							name="password"
							type={showPassword ? 'text' : 'password'}
							placeholder="••••••••"
							class="pl-10 pr-10"
							bind:value={password}
							required
						/>
						<button
							type="button"
							onclick={togglePassword}
							class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
						>
							{#if showPassword}
								<EyeOff class="h-4 w-4" />
							{:else}
								<Eye class="h-4 w-4" />
							{/if}
						</button>
					</div>

					<!-- Password Rules -->
					{#if password.length > 0}
						<div class="space-y-1 pt-1">
							{#each passwordRules as rule}
								<div class="flex items-center gap-2 text-xs">
									{#if rule.valid}
										<Check class="h-3 w-3 text-success" />
										<span class="text-success">{rule.label}</span>
									{:else}
										<X class="h-3 w-3 text-muted-foreground" />
										<span class="text-muted-foreground">{rule.label}</span>
									{/if}
								</div>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Confirm Password -->
				<div class="space-y-2">
					<Label for="confirmPassword">Konfirmasi Password</Label>
					<div class="relative">
						<Lock class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							id="confirmPassword"
							name="confirmPassword"
							type={showPassword ? 'text' : 'password'}
							placeholder="••••••••"
							class="pl-10"
							bind:value={confirmPassword}
							required
						/>
					</div>
					{#if confirmPassword.length > 0 && !passwordsMatch}
						<p class="text-xs text-destructive">Password tidak cocok</p>
					{/if}
				</div>

				<!-- Submit Button -->
				<Button
					type="submit"
					class="w-full gradient-primary"
					size="lg"
					disabled={isLoading || !allRulesValid || !passwordsMatch}
				>
					{#if isLoading}
						<span
							class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
						></span>
						Memproses...
					{:else}
						Daftar
					{/if}
				</Button>
			</form>
		</Card.Content>

		<Card.Footer class="justify-center">
			<p class="text-sm text-muted-foreground">
				Sudah punya akun?
				<a href="/login" class="font-medium text-primary hover:underline">Masuk</a>
			</p>
		</Card.Footer>
	</Card.Root>
</div>
