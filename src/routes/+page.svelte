<script lang="ts">
	import Icon from '@iconify/svelte';

	const stats = [
		{ label: 'Courses', value: '12' },
		{ label: 'Lessons', value: '86' },
		{ label: 'Quizzes', value: '34' }
	];

	const tracks = [
		{
			title: 'SvelteKit Core',
			description: 'Routing, loading, actions, auth, and deploy basics.',
			accent: 'from-cyan-300/35 to-emerald-400/10',
			progress: 72
		},
		{
			title: 'Postgres Data',
			description: 'Schema design, Drizzle queries, migrations, and checks.',
			accent: 'from-rose-300/30 to-orange-400/10',
			progress: 44
		}
	];
</script>

<svelte:head>
	<title>Course Forge</title>
	<meta
		name="description"
		content="Dark course platform shell for lessons, progress, and quizzes."
	/>
</svelte:head>

<section class="grid gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
	<div class="space-y-7">
		<div
			class="inline-flex items-center gap-2 rounded-[1rem] border border-white/10 bg-white/6 px-3 py-2 text-sm text-zinc-300 shadow-xl shadow-black/20"
		>
			<Icon icon="lucide:sparkles" width="16" height="16" class="text-cyan-200" />
			Learn. Track. Pass.
		</div>

		<div class="space-y-4">
			<h1
				class="max-w-3xl text-5xl font-black tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl"
			>
				Course platform with quiet focus.
			</h1>
			<p class="max-w-xl text-lg leading-8 text-zinc-400">
				Browse courses, finish lessons, prove knowledge with quizzes. No noise. Progress visible at
				glance.
			</p>
		</div>

		<div class="flex flex-col gap-3 sm:flex-row">
			<a
				href="/courses"
				class="inline-flex items-center justify-center gap-2 rounded-[1.15rem] bg-zinc-100 px-5 py-3 font-bold text-zinc-950 shadow-2xl shadow-black/30 transition hover:bg-white"
			>
				Explore courses
				<Icon icon="lucide:arrow-right" width="18" height="18" />
			</a>
			<a
				href="/register"
				class="inline-flex items-center justify-center rounded-[1.15rem] border border-white/10 bg-white/6 px-5 py-3 font-semibold text-zinc-100 transition hover:bg-white/10"
			>
				Create account
			</a>
		</div>
	</div>

	<aside class="soft-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
		<div class="absolute top-8 -left-12 size-40 rounded-[3rem] bg-cyan-300/20 blur-2xl"></div>
		<div class="absolute -right-10 bottom-8 size-36 rounded-[3rem] bg-rose-300/20 blur-2xl"></div>

		<div class="relative space-y-4">
			<div class="flex items-center justify-between rounded-[1.5rem] bg-black/20 p-3">
				<div>
					<p class="text-sm text-zinc-400">Current run</p>
					<p class="font-bold text-white">Foundations</p>
				</div>
				<div class="grid size-12 place-items-center rounded-[1.2rem] bg-white text-zinc-950">
					<Icon icon="lucide:play" width="21" height="21" />
				</div>
			</div>

			{#each tracks as track}
				<article
					class="rounded-[1.7rem] border border-white/8 bg-[#252525]/90 p-4 shadow-xl shadow-black/20"
				>
					<div class={`mb-4 h-24 rounded-[1.4rem] bg-gradient-to-br ${track.accent} p-4`}>
						<span
							class="grid size-12 place-items-center rounded-[1rem] bg-black/25 text-white shadow-inner"
						>
							<Icon icon="lucide:book-open-check" width="22" height="22" />
						</span>
					</div>
					<div class="flex items-start justify-between gap-4">
						<div>
							<h2 class="font-bold text-white">{track.title}</h2>
							<p class="mt-1 text-sm leading-6 text-zinc-500">{track.description}</p>
						</div>
						<span class="rounded-full bg-white/7 px-2.5 py-1 text-sm font-semibold text-zinc-300"
							>{track.progress}%</span
						>
					</div>
					<div class="mt-4 h-2 overflow-hidden rounded-full bg-white/7">
						<div class="h-full rounded-full bg-cyan-300" style={`width: ${track.progress}%`}></div>
					</div>
				</article>
			{/each}
		</div>
	</aside>
</section>

<section class="grid gap-3 sm:grid-cols-3">
	{#each stats as stat}
		<article class="soft-panel rounded-[1.6rem] p-5">
			<p class="text-3xl font-black tracking-[-0.04em] text-white">{stat.value}</p>
			<p class="mt-1 text-sm text-zinc-500">{stat.label} ready for first content slice</p>
		</article>
	{/each}
</section>
