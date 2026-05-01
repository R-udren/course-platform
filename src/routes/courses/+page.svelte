<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const accents = ['bg-[var(--accent-2)]', 'bg-[var(--accent)]', 'bg-[#f2f1ec]'];
	const glows = ['bg-[var(--accent-2)]/18', 'bg-[var(--accent)]/12', 'bg-white/10'];
</script>

<svelte:head>
	<title>Courses | Course Forge</title>
</svelte:head>

<section class="mx-auto max-w-3xl space-y-3 text-center">
	<p class="text-zinc-500">Catalog</p>
	<h1 class="text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">Pick next course.</h1>
	<p class="text-zinc-400">Published courses from database.</p>
</section>

{#if data.courses.length === 0}
	<section class="soft-panel mt-10 p-8 text-center text-zinc-400">
		No published courses yet.
	</section>
{:else}
	<section class="mt-10 grid gap-4 md:grid-cols-2">
		{#each data.courses as course, index (course.id)}
			{@const progress = data.progressByCourse[course.id]}
			<article class="soft-panel highlight-card group relative overflow-hidden p-5 transition">
				<div
					class={`absolute top-8 -left-8 size-28 rounded-[34%] ${glows[index % glows.length]} blur-2xl transition group-hover:opacity-80`}
				></div>
				<div class="relative flex gap-5">
					{#if course.imageUrl}
						<img
							src={course.imageUrl}
							alt=""
							class="h-14 w-14 min-w-14 shrink-0 rounded-[18px] object-cover shadow-lg shadow-black/30"
						/>
					{:else}
						<span
							class={`grid h-14 w-14 min-w-14 shrink-0 place-items-center rounded-[18px] ${accents[index % accents.length]} text-zinc-950 shadow-lg shadow-black/30`}
						>
							<Icon
								icon="lucide:book-marked"
								width="24"
								height="24"
								class="h-6 w-6 max-w-none shrink-0"
							/>
						</span>
					{/if}
					<div class="min-w-0 space-y-3">
						<div>
							<h2 class="text-xl font-bold text-white">{course.title}</h2>
							<p class="mt-1 leading-6 text-zinc-500">{course.description}</p>
						</div>
						<div class="flex flex-wrap gap-2 text-sm text-zinc-300">
							<span class="rounded-full bg-white/7 px-3 py-1">
								{progress?.completedCount ?? 0} / {progress?.totalCount ?? 0} lessons
							</span>
							<span class="rounded-full bg-white/7 px-3 py-1">
								{course.modules.length} modules
							</span>
							<a
								href={resolve(`/courses/${course.slug}`)}
								class="rounded-full bg-white/90 px-3 py-1 font-bold text-zinc-950"
							>
								Open
							</a>
						</div>
					</div>
				</div>
			</article>
		{/each}
	</section>
{/if}
