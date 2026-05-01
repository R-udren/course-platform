<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Join | Course Forge</title>
</svelte:head>

<section class="mx-auto max-w-2xl py-8">
	<form method="POST" class="soft-panel relative overflow-hidden p-6 sm:p-8" use:enhance>
		<div
			class="absolute top-12 -left-12 size-40 rounded-[34%] bg-[var(--accent)]/13 blur-2xl"
		></div>
		<div class="relative space-y-6">
			<div class="space-y-3 text-center">
				<span
					class="mx-auto grid size-14 place-items-center rounded-[34%] bg-[#f2f1ec] text-zinc-950"
				>
					<Icon icon="lucide:user-plus" width="26" height="26" />
				</span>
				<h1 class="text-4xl font-black tracking-[-0.045em] text-white">Create learner profile.</h1>
				<p class="text-zinc-400">Minimum setup now. Roles and admin tools come later.</p>
			</div>

			<label class="block space-y-2 text-sm font-medium text-zinc-300">
				<span>Name</span>
				<input
					class="field"
					name="name"
					autocomplete="name"
					value={form?.name ?? ''}
					placeholder="Ada Lovelace"
					required
				/>
			</label>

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
					autocomplete="new-password"
					minlength="8"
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
				Join platform
				<Icon icon="lucide:arrow-right" width="18" height="18" />
			</button>

			<p class="text-center text-sm text-zinc-500">
				Have account?
				<a href={resolve('/login')} class="font-semibold text-zinc-100 hover:text-white">Login</a>
			</p>
		</div>
	</form>
</section>
