<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { isAdminUser } from '$lib/authz';
	import Icon from '@iconify/svelte';

	type User = NonNullable<App.Locals['user']>;
	let { user }: { user: User | null } = $props();

	let path = $derived(page.url.pathname);
	let initials = $derived(
		user?.name
			?.split(' ')
			.map((part: string) => part[0])
			.join('')
			.slice(0, 2)
			.toUpperCase() ?? 'U'
	);
	let isAdmin = $derived(isAdminUser(user));
</script>

<header class="fixed inset-x-0 top-5 z-50 flex h-14 justify-center px-2">
	<div
		class="shell-bar grid h-full w-[min(100%-1rem,38rem)] grid-cols-[4rem_1fr_4rem] items-center gap-3 px-2"
	>
		<a
			href={resolve('/')}
			class="grid aspect-square h-10 place-items-center justify-self-start rounded-[14px] bg-[#f2f1ec] text-[#101111] shadow-[0_8px_22px_rgba(0,0,0,0.22)]"
			aria-label="Go home"
		>
			<Icon icon="lucide:graduation-cap" width="19" height="19" />
		</a>

		<nav
			class="flex h-full items-center justify-center gap-1 rounded-sm px-1 text-sm text-zinc-400"
			aria-label="Primary navigation"
		>
			<a href={resolve('/')} class={`nav-pill px-3 py-2 ${path === '/' ? 'nav-pill-active' : ''}`}>
				<Icon icon="lucide:radar" width="16" height="16" />
				Home
			</a>
			<a
				href={resolve('/courses')}
				class={`nav-pill px-3 py-2 ${path === '/courses' ? 'nav-pill-active' : ''}`}
			>
				<Icon icon="lucide:library" width="16" height="16" />
				Courses
			</a>
			{#if isAdmin}
				<a
					href={resolve('/admin')}
					class={`nav-pill px-3 py-2 ${path === '/admin' ? 'nav-pill-active' : ''}`}
				>
					<Icon icon="lucide:shield" width="16" height="16" />
					Admin
				</a>
			{/if}
		</nav>

		<div class="flex h-full items-center justify-self-end">
			{#if user}
				<a
					href={resolve('/profile')}
					class="grid aspect-square h-10 place-items-center rounded-[14px] bg-[var(--accent)] text-sm font-black text-[#182107] shadow-[0_8px_22px_rgba(184,255,53,0.18)]"
					aria-label="Open profile"
				>
					{initials}
				</a>
			{:else}
				<a href={resolve('/login')} class="nav-pill px-3 py-2 text-sm font-medium">Login</a>
			{/if}
		</div>
	</div>
</header>
