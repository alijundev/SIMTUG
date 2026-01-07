<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import * as Card from '$lib/components/ui/card';
	import { Separator } from '$lib/components/ui/separator';
	import { ListTodo, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-svelte';

	let { form } = $props();

	let showPassword = $state(false);
	let isLoading = $state(false);

	function togglePassword() {
		showPassword = !showPassword;
	}
</script>

<svelte:head>
	<title>Masuk - SIMTUG</title>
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
				<Card.Title class="text-2xl">Selamat Datang Kembali</Card.Title>
				<Card.Description>Masuk ke akun untuk melanjutkan</Card.Description>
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
				</div>

				<!-- Remember & Forgot -->
				<div class="flex items-center justify-between">
					<label class="flex items-center gap-2 text-sm">
						<input type="checkbox" class="h-4 w-4 rounded border-border bg-secondary" />
						Ingat Saya
					</label>
					<a href="/forgot-password" class="text-sm text-primary hover:underline">
						Lupa Password?
					</a>
				</div>

				<!-- Submit Button -->
				<Button type="submit" class="w-full gradient-primary" size="lg" disabled={isLoading}>
					{#if isLoading}
						<span
							class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
						></span>
						Memproses...
					{:else}
						Masuk
					{/if}
				</Button>
			</form>

			<!-- <div class="relative my-6">
				<Separator />
				<span
					class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground"
				>
					atau
				</span>
			</div> -->

			<!-- Google Login (disabled for now) -->
			<!-- <Button variant="outline" class="w-full" size="lg" disabled>
				<svg class="mr-2 h-5 w-5" viewBox="0 0 24 24">
					<path
						fill="currentColor"
						d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
					/>
					<path
						fill="currentColor"
						d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
					/>
					<path
						fill="currentColor"
						d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
					/>
					<path
						fill="currentColor"
						d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
					/>
				</svg>
				Login dengan Google (Segera)
			</Button> -->
		</Card.Content>

		<Card.Footer class="justify-center">
			<p class="text-sm text-muted-foreground">
				Belum punya akun?
				<a href="/register" class="font-medium text-primary hover:underline">Daftar</a>
			</p>
		</Card.Footer>
	</Card.Root>
</div>
