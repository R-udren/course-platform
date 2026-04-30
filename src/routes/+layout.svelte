<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import AppHeader from '$lib/components/AppHeader.svelte';
	import type { LayoutData } from './$types';

	let { children, data }: { children: import('svelte').Snippet; data: LayoutData } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="app-shell">
	<div class="ambient ambient-cyan"></div>
	<div class="ambient ambient-ember"></div>
	<AppHeader user={data.user} />
	<main class="mx-auto w-[min(100%-1.5rem,58rem)] pt-12 pb-20">
		{@render children()}
	</main>
</div>
