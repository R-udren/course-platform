<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';

	const courseCards = [
		{
			title: 'SvelteKit Core',
			description: 'Routes, actions, auth, loading data, and deploy flow.',
			meta: '18 lessons',
			accent: 'bg-[var(--accent-2)]',
			icon: 'lucide:braces',
			progress: 72
		},
		{
			title: 'Course Progress',
			description: 'Track lesson completion, active runs, and next steps.',
			meta: '0 started',
			accent: 'bg-[var(--accent)]',
			icon: 'lucide:chart-no-axes-column-increasing',
			progress: 38
		},
		{
			title: 'Quiz Practice',
			description: 'Answer checks, attempts, and results that expose weak spots.',
			meta: '34 quizzes',
			accent: 'bg-[#f2f1ec]',
			icon: 'lucide:badge-check',
			progress: 54
		}
	];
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

		<h1 class="text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">
			Welcome to
			<span class="inline-flex items-center gap-3">
				<span
					class="grid size-11 place-items-center rounded-[34%] bg-[var(--accent-2)] text-white shadow-lg shadow-black/30"
				>
					<Icon icon="lucide:book-open-check" width="24" height="24" class="size-6 shrink-0" />
				</span>
				Course Forge
			</span>
		</h1>

		<p class="mt-4 max-w-xl text-lg leading-8 text-zinc-500">
			Focused lessons, steady progress, and quiz checks for students who want clean learning without
			dashboard noise.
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
	<div class="grid gap-5 md:grid-cols-3">
		{#each courseCards as card (card.title)}
			<article class="soft-panel highlight-card relative overflow-hidden p-6 transition">
				<div class="mb-8 flex items-start gap-4">
					<span
						class={`grid h-12 w-12 min-w-12 shrink-0 place-items-center rounded-[34%] ${card.accent} text-zinc-950 shadow-lg shadow-black/25`}
					>
						<Icon
							icon={card.icon}
							width="22"
							height="22"
							class="h-[22px] w-[22px] max-w-none shrink-0"
						/>
					</span>
					<div class="min-w-0">
						<h2 class="font-black text-white">{card.title}</h2>
						<p class="mt-1 text-sm leading-5 text-zinc-500">{card.description}</p>
					</div>
				</div>

				<div class="space-y-2">
					<div class="h-2 overflow-hidden rounded-full bg-white/8">
						<div
							class="h-full rounded-full bg-[var(--accent)]"
							style={`width: ${card.progress}%`}
						></div>
					</div>
					<div class="flex items-center justify-between text-sm font-semibold text-zinc-500">
						<span>{card.meta}</span>
						<span>{card.progress}%</span>
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>
