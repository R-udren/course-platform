<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let lessonCount = $derived(data.progress.totalCount);
	let progress = $derived(data.progress.percent);
</script>

<svelte:head>
	<title>{data.course.title} | Course Forge</title>
</svelte:head>

<section class="soft-panel relative overflow-hidden p-6 md:p-8">
	{#if data.course.imageUrl}
		<img
			src={data.course.imageUrl}
			alt=""
			class="absolute inset-0 h-full w-full object-cover opacity-12"
		/>
	{/if}
	<div class="absolute top-8 -right-16 size-44 rounded-[34%] bg-[var(--accent)]/12 blur-3xl"></div>
	<div class="relative max-w-2xl space-y-5">
		<a href={resolve('/courses')} class="nav-pill inline-flex bg-white/7 px-3 py-1.5 text-sm">
			<Icon icon="lucide:arrow-left" width="16" height="16" />
			Courses
		</a>
		<div>
			<p class="text-sm font-bold text-[var(--accent)]">{lessonCount} lessons</p>
			<h1 class="mt-2 text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">
				{data.course.title}
			</h1>
			<p class="mt-3 leading-7 text-zinc-400">{data.course.description}</p>
		</div>

		<div class="max-w-md space-y-2">
			<div class="h-2 overflow-hidden rounded-full bg-white/8">
				<div class="h-full rounded-full bg-[var(--accent)]" style={`width: ${progress}%`}></div>
			</div>
			<p class="text-sm text-zinc-500">
				{data.progress.completedCount} / {lessonCount} lessons complete · {progress}%
			</p>
		</div>

		{#if data.enrolled}
			<p
				class="inline-flex rounded-[14px] bg-[var(--accent-soft)] px-4 py-2 text-sm font-bold text-[var(--accent)]"
			>
				Enrolled
			</p>
		{:else}
			<form method="POST" action="?/enroll" use:enhance>
				<button class="button-primary inline-flex items-center gap-2 px-5 py-3">
					Enroll
					<Icon icon="lucide:arrow-right" width="18" height="18" />
				</button>
			</form>
		{/if}

		{#if form?.message}
			<p class="text-sm text-zinc-400">{form.message}</p>
		{/if}
	</div>
</section>

<section class="mt-6 space-y-4">
	{#if data.course.modules.length === 0}
		<div class="soft-panel p-6 text-zinc-400">No modules yet.</div>
	{:else}
		{#each data.course.modules as module (module.id)}
			<article class="soft-panel p-5">
				<h2 class="text-xl font-black text-white">{module.title}</h2>
				{#if module.lessons.length === 0}
					<p class="mt-3 text-zinc-500">No lessons yet.</p>
				{:else}
					<div class="mt-4 grid gap-2">
						{#each module.lessons as lesson (lesson.id)}
							<a
								href={data.enrolled
									? resolve(`/courses/${data.course.slug}/lessons/${lesson.id}`)
									: resolve('/login')}
								class="flex items-center justify-between rounded-[16px] border border-white/8 bg-white/[0.03] px-4 py-3 text-zinc-300 hover:bg-white/[0.06]"
							>
								<span>{lesson.title}</span>
								<Icon icon="lucide:chevron-right" width="16" height="16" />
							</a>
						{/each}
					</div>
				{/if}
			</article>
		{/each}
	{/if}
</section>
