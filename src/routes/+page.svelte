<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const accents = ['bg-[var(--accent-2)]', 'bg-[var(--accent)]', 'bg-[#f2f1ec]'];
</script>

<svelte:head>
	<title>Course Forge</title>
	<meta name="description" content="Focused course platform for lessons, progress, and quizzes." />
</svelte:head>

<section class="relative min-h-[34rem]">
	<div
		class="mx-auto flex min-h-[34rem] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center"
	>
		<a href={resolve('/courses')} class="nav-pill mb-5 bg-white/7 px-3 py-1.5 text-xs font-bold">
			<span class="text-[var(--accent)]">✱</span>
			New course path
			<Icon icon="lucide:chevron-right" width="14" height="14" class="size-3.5 shrink-0" />
		</a>

		<h1 class="max-w-3xl text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">
			Master focused courses without dashboard noise.
		</h1>

		<p class="mt-4 max-w-xl text-lg leading-8 text-zinc-500">
			Follow structured lessons, track progress, and use quizzes to see what needs more practice.
		</p>

		<div class="mt-7 flex flex-wrap items-center justify-center gap-2">
			<a
				href={resolve('/courses')}
				class="button-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
			>
				Browse courses
				<Icon icon="lucide:server" width="16" height="16" class="size-4 shrink-0" />
			</a>
			<a
				href={resolve('/register')}
				class="button-muted inline-flex items-center gap-2 px-4 py-2 text-sm"
			>
				Join free
				<Icon icon="lucide:users" width="16" height="16" class="size-4 shrink-0" />
			</a>
		</div>
	</div>
</section>

<section class="pb-6">
	{#if data.courses.length === 0}
		<div class="soft-panel p-6 text-center text-zinc-400">
			No published courses yet. Admin can create first course.
		</div>
	{:else}
		<div class="grid gap-5 md:grid-cols-3">
			{#each data.courses.slice(0, 3) as course, index (course.id)}
				{@const progress = data.progressByCourse[course.id]}
				<article
					class="soft-panel highlight-card relative flex h-full flex-col overflow-hidden p-6 transition"
				>
					<div class="mb-8 flex items-start gap-4">
						{#if course.imageUrl}
							<img
								src={course.imageUrl}
								alt=""
								class="h-12 w-12 min-w-12 shrink-0 rounded-[16px] object-cover shadow-lg shadow-black/25"
							/>
						{:else}
							<span
								class={`grid h-12 w-12 min-w-12 shrink-0 place-items-center rounded-[16px] ${accents[index % accents.length]} text-zinc-950 shadow-lg shadow-black/25`}
							>
								<Icon
									icon="lucide:book-marked"
									width="22"
									height="22"
									class="size-5.5 max-w-none shrink-0"
								/>
							</span>
						{/if}
						<div class="min-w-0">
							<h2 class="font-black text-white">{course.title}</h2>
							<p class="mt-1 text-sm leading-5 text-zinc-500">{course.description}</p>
						</div>
					</div>

					<div class="mt-auto space-y-2">
						<div class="h-2 overflow-hidden rounded-full bg-white/8">
							<div
								class="h-full rounded-full bg-[var(--accent)]"
								style={`width: ${progress?.percent ?? 0}%`}
							></div>
						</div>
						<div class="flex items-center justify-between text-sm font-semibold text-zinc-500">
							<span>{progress?.completedCount ?? 0} / {progress?.totalCount ?? 0} lessons</span>
							<a href={resolve(`/courses/${course.slug}`)} class="text-zinc-100 hover:text-white"
								>Open</a
							>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</section>
