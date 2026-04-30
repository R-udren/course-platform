<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';

	type User = NonNullable<App.Locals['user']>;
	let { user }: { user: User | null } = $props();

	const navItems = [
		{ href: '/', label: 'Home', icon: 'lucide:radar' },
		{ href: '/courses', label: 'Courses', icon: 'lucide:library' }
	] as const;

	let initials = $derived(
		user?.name
			?.split(' ')
			.map((part: string) => part[0])
			.join('')
			.slice(0, 2)
			.toUpperCase() ?? 'U'
	);
</script>

<header
	class="shell-bar sticky top-4 z-20 mx-auto flex w-[min(100%-1.5rem,58rem)] items-center justify-between rounded-[1.75rem] p-2"
>
	<a href={resolve('/')} class="nav-pill px-2 py-1.5 text-sm font-semibold text-white">
		<span class="icon-tile size-10">
			<Icon icon="lucide:graduation-cap" width="22" height="22" />
		</span>
		<span class="hidden sm:block">Course Forge</span>
	</a>

	<nav class="flex items-center gap-1 rounded-[1.25rem] bg-black/18 p-1 text-sm text-zinc-400">
		{#each navItems as item (item.href)}
			{@const active = page.url.pathname === item.href}
			<a href={resolve(item.href)} class={`nav-pill px-3 py-2 ${active ? 'nav-pill-active' : ''}`}>
				<Icon icon={item.icon} width="16" height="16" />
				<span>{item.label}</span>
			</a>
		{/each}
	</nav>

	<div class="flex items-center gap-2">
		{#if user}
			<a href={resolve('/profile')} class="nav-pill hidden px-3 py-2 text-sm font-medium sm:block">
				{user.name || 'Profile'}
			</a>
			<form method="POST" action={resolve('/logout')}>
				<button
					class="grid size-10 place-items-center rounded-[1rem] bg-cyan-400/15 text-cyan-100 ring-1 ring-cyan-300/20 transition hover:bg-cyan-300/25"
					aria-label="Sign out"
				>
					<span class="text-sm font-bold">{initials}</span>
				</button>
			</form>
		{:else}
			<a href={resolve('/login')} class="nav-pill px-3 py-2 text-sm font-medium">Login</a>
			<a href={resolve('/register')} class="button-primary px-3 py-2 text-sm">Join</a>
		{/if}
	</div>
</header>
