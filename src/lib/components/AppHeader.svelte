<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import type { User } from 'better-auth/minimal';

	let { user }: { user: User | null } = $props();

	const navItems = [
		{ href: '/', label: 'Home', icon: 'lucide:radar' },
		{ href: '/courses', label: 'Courses', icon: 'lucide:library' }
	];

	let initials = $derived(
		user?.name
			?.split(' ')
			.map((part) => part[0])
			.join('')
			.slice(0, 2)
			.toUpperCase() ?? 'U'
	);
</script>

<header
	class="sticky top-4 z-20 mx-auto flex w-[min(100%-1.5rem,58rem)] items-center justify-between rounded-[1.75rem] border border-white/10 bg-[#202020]/85 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
>
	<a
		href="/"
		class="flex items-center gap-3 rounded-[1.25rem] px-2 py-1.5 text-sm font-semibold text-white transition hover:bg-white/5"
	>
		<span
			class="grid size-10 place-items-center rounded-[1rem] bg-white text-[#111] shadow-lg shadow-black/30"
		>
			<Icon icon="lucide:graduation-cap" width="22" height="22" />
		</span>
		<span class="hidden sm:block">Course Forge</span>
	</a>

	<nav class="flex items-center gap-1 rounded-[1.25rem] bg-black/18 p-1 text-sm text-zinc-400">
		{#each navItems as item}
			{@const active = page.url.pathname === item.href}
			<a
				href={item.href}
				class={`flex items-center gap-2 rounded-[1rem] px-3 py-2 transition ${active ? 'bg-zinc-100 text-zinc-950 shadow-lg shadow-black/20' : 'hover:bg-white/6 hover:text-white'}`}
			>
				<Icon icon={item.icon} width="16" height="16" />
				<span>{item.label}</span>
			</a>
		{/each}
	</nav>

	<div class="flex items-center gap-2">
		{#if user}
			<a
				href="/profile"
				class="hidden rounded-[1rem] px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/6 sm:block"
			>
				{user.name || 'Profile'}
			</a>
			<form method="POST" action="/logout">
				<button
					class="grid size-10 place-items-center rounded-[1rem] bg-cyan-400/15 text-cyan-100 ring-1 ring-cyan-300/20 transition hover:bg-cyan-300/25"
					aria-label="Sign out"
				>
					<span class="text-sm font-bold">{initials}</span>
				</button>
			</form>
		{:else}
			<a
				href="/login"
				class="rounded-[1rem] px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/6"
				>Login</a
			>
			<a
				href="/register"
				class="rounded-[1rem] bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/25 transition hover:bg-white"
				>Join</a
			>
		{/if}
	</div>
</header>
