<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head>
	<title>{data.lesson.title} | {data.course.title}</title>
</svelte:head>

<article class="soft-panel mx-auto max-w-3xl p-6 md:p-8">
	<a
		href={resolve(`/courses/${data.course.slug}`)}
		class="nav-pill inline-flex bg-white/7 px-3 py-1.5 text-sm"
	>
		<Icon icon="lucide:arrow-left" width="16" height="16" />
		{data.course.title}
	</a>

	<div class="mt-6 border-b border-white/10 pb-6">
		<p class="text-sm font-bold text-[var(--accent)]">{data.lesson.moduleTitle}</p>
		<h1 class="mt-2 text-4xl font-black tracking-[-0.045em] text-white">{data.lesson.title}</h1>
	</div>

	<div class="prose prose-invert mt-6 max-w-none text-zinc-300">
		<p>
			Lesson content source: <code>{data.lesson.contentPath}</code>. Add mdsvex files here when
			content is ready.
		</p>
		{#if data.lesson.videoUrl}
			<p>Video URL: <code>{data.lesson.videoUrl}</code></p>
		{/if}
	</div>

	<div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
		<div class="flex gap-2">
			{#if data.previousLesson}
				<a
					href={resolve(`/courses/${data.course.slug}/lessons/${data.previousLesson.id}`)}
					class="button-muted inline-flex items-center gap-2 px-4 py-2 text-sm"
				>
					<Icon icon="lucide:arrow-left" width="16" height="16" />
					Previous
				</a>
			{/if}
			{#if data.nextLesson}
				<a
					href={resolve(`/courses/${data.course.slug}/lessons/${data.nextLesson.id}`)}
					class="button-muted inline-flex items-center gap-2 px-4 py-2 text-sm"
				>
					Next
					<Icon icon="lucide:arrow-right" width="16" height="16" />
				</a>
			{/if}
		</div>

		<form method="POST" action={data.completed ? '?/reopen' : '?/complete'} use:enhance>
			<button class="button-primary inline-flex items-center gap-2 px-4 py-2 text-sm">
				{data.completed ? 'Mark incomplete' : 'Mark complete'}
				<Icon icon={data.completed ? 'lucide:rotate-ccw' : 'lucide:check'} width="16" height="16" />
			</button>
		</form>
	</div>

	{#if form?.message}
		<p class="mt-4 text-sm text-zinc-400">{form.message}</p>
	{/if}
</article>
