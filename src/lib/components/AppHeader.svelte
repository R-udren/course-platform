<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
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
</script>

<header class="fixed inset-x-0 top-5 z-50 flex h-14 justify-center px-2">
	<div
		class="shell-bar flex h-full w-[min(100%-1rem,38rem)] items-center justify-between gap-4 px-2"
	>
		<a
			href={resolve('/')}
			class="grid aspect-square h-10 place-items-center rounded-[1.25rem] bg-[#f2f1ec] text-[#101111] shadow-[0_8px_22px_rgba(0,0,0,0.22)]"
			aria-label="Go home"
		>
			<Icon icon="lucide:graduation-cap" width="19" height="19" />
		</a>

		<nav
			class="flex h-full items-center gap-1 rounded-sm px-1 text-sm text-zinc-400"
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
		</nav>

		<div class="flex h-full items-center gap-2">
			{#if user}
				<a
					href={resolve('/profile')}
					class="grid aspect-square h-10 place-items-center rounded-[1.25rem] bg-[var(--accent)] text-sm font-black text-[#182107] shadow-[0_8px_22px_rgba(184,255,53,0.18)]"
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
