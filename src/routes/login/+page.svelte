<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Login | Course Forge</title>
</svelte:head>

<section class="mx-auto grid max-w-4xl gap-6 py-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
	<aside class="soft-panel relative overflow-hidden p-6">
		<div
			class="absolute top-10 -right-12 size-36 rounded-[34%] bg-[var(--accent-2)]/18 blur-2xl"
		></div>
		<div class="relative space-y-5">
			<span class="grid size-14 place-items-center rounded-[34%] bg-[#f2f1ec] text-zinc-950">
				<Icon icon="lucide:lock-keyhole" width="26" height="26" />
			</span>
			<div>
				<h1 class="text-4xl font-black tracking-[-0.045em] text-white">Back to lessons.</h1>
				<p class="mt-3 leading-7 text-zinc-400">
					Sign in to keep lesson progress, quiz attempts, and course state tied to you.
				</p>
			</div>
		</div>
	</aside>

	<form method="POST" class="soft-panel space-y-5 p-6" use:enhance>
		<label class="block space-y-2 text-sm font-medium text-zinc-300">
			<span>Email</span>
			<input
				class="field"
				type="email"
				name="email"
				autocomplete="email"
				value={form?.email ?? ''}
				placeholder="you@example.com"
				required
			/>
		</label>

		<label class="block space-y-2 text-sm font-medium text-zinc-300">
			<span>Password</span>
			<input
				class="field"
				type="password"
				name="password"
				autocomplete="current-password"
				placeholder="At least 8 chars"
				required
			/>
		</label>

		{#if form?.message}
			<p
				class="rounded-[1rem] border border-[var(--danger-line)] bg-[var(--danger-soft)] px-4 py-3 text-sm text-[var(--danger-text)]"
			>
				{form.message}
			</p>
		{/if}

		<button class="button-primary flex w-full items-center justify-center gap-2 px-5 py-3">
			Login
			<Icon icon="lucide:arrow-right" width="18" height="18" />
		</button>

		<p class="text-center text-sm text-zinc-500">
			No account?
			<a href={resolve('/register')} class="font-semibold text-zinc-100 hover:text-white"
				>Create one</a
			>
		</p>
	</form>
</section>
