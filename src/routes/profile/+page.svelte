<script lang="ts">
	import Icon from '@iconify/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let stats = $derived([
		{
			label: 'Lessons complete',
			value: `${data.stats.lessonTotals.completed} / ${data.stats.lessonTotals.total}`
		},
		{ label: 'Enrolled courses', value: data.stats.enrolledCount.toString() },
		{ label: 'Active course', value: data.stats.activeCourse }
	]);
</script>

<svelte:head>
	<title>Profile | Course Forge</title>
</svelte:head>

<section class="grid gap-5 py-8 lg:grid-cols-[1fr_0.8fr]">
	<article class="soft-panel relative overflow-hidden p-6 sm:p-8">
		<div
			class="absolute top-10 -right-10 size-44 rounded-[34%] bg-[var(--accent-2)]/16 blur-2xl"
		></div>
		<div class="relative flex flex-col gap-6 sm:flex-row sm:items-center">
			<div
				class="grid size-24 place-items-center rounded-[34%] bg-[var(--accent)] text-3xl font-black text-zinc-950 shadow-2xl shadow-black/30"
			>
				{(data.user.name || 'U').slice(0, 1).toUpperCase()}
			</div>
			<div>
				<p class="text-zinc-500">Signed in</p>
				<h1 class="text-4xl font-black tracking-[-0.045em] text-white">
					{data.user.name || 'Learner'}
				</h1>
				<p class="mt-2 text-zinc-400">{data.user.email}</p>
			</div>
		</div>
	</article>

	<form
		method="POST"
		action="/logout"
		class="soft-panel flex items-center justify-between gap-4 p-6"
	>
		<div>
			<p class="font-bold text-white">End session</p>
			<p class="mt-1 text-sm text-zinc-500">Clears current auth cookie.</p>
		</div>
		<button
			class="grid size-12 place-items-center rounded-[1.2rem] bg-white/7 text-zinc-200 transition hover:bg-white/12"
			aria-label="Sign out"
		>
			<Icon icon="lucide:log-out" width="21" height="21" />
		</button>
	</form>
</section>

<section class="grid gap-3 sm:grid-cols-3">
	{#each stats as item (item.label)}
		<article class="soft-panel p-5">
			<p class="text-2xl font-black tracking-[-0.04em] text-white">{item.value}</p>
			<p class="mt-1 text-sm text-zinc-500">{item.label}</p>
		</article>
	{/each}
</section>

<section class="mt-5 space-y-3">
	<h2 class="text-xl font-black text-white">Your courses</h2>
	{#if data.enrolledCourses.length === 0}
		<div class="soft-panel p-5 text-zinc-400">No enrolled courses yet.</div>
	{:else}
		{#each data.enrolledCourses as course (course.id)}
			<article class="soft-panel p-5">
				<div class="flex items-start justify-between gap-4">
					<div>
						<h3 class="font-black text-white">{course.title}</h3>
						<p class="mt-1 text-sm text-zinc-500">{course.description}</p>
					</div>
					<p class="shrink-0 text-sm font-bold text-[var(--accent)]">{course.progress.percent}%</p>
				</div>
				<div class="mt-4 h-2 overflow-hidden rounded-full bg-white/8">
					<div
						class="h-full rounded-full bg-[var(--accent)]"
						style={`width: ${course.progress.percent}%`}
					></div>
				</div>
			</article>
		{/each}
	{/if}
</section>
