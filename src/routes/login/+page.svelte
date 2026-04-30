<script lang="ts">
	import { enhance } from '$app/forms';
	import Icon from '@iconify/svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Login | Course Forge</title>
</svelte:head>

<section class="mx-auto grid max-w-4xl gap-6 py-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
	<aside class="soft-panel relative overflow-hidden rounded-[2rem] p-6">
		<div class="absolute top-10 -right-12 size-36 rounded-[2rem] bg-cyan-300/20 blur-2xl"></div>
		<div class="relative space-y-5">
			<span class="grid size-14 place-items-center rounded-[1.2rem] bg-zinc-100 text-zinc-950">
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

	<form method="POST" class="soft-panel space-y-5 rounded-[2rem] p-6" use:enhance>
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
				class="rounded-[1rem] border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100"
			>
				{form.message}
			</p>
		{/if}

		<button
			class="flex w-full items-center justify-center gap-2 rounded-[1.15rem] bg-zinc-100 px-5 py-3 font-bold text-zinc-950 shadow-xl shadow-black/30 transition hover:bg-white"
		>
			Login
			<Icon icon="lucide:arrow-right" width="18" height="18" />
		</button>

		<p class="text-center text-sm text-zinc-500">
			No account?
			<a href="/register" class="font-semibold text-zinc-100 hover:text-white">Create one</a>
		</p>
	</form>
</section>
