<script lang="ts">
	import Icon from '@iconify/svelte';

	const courses = [
		{
			title: 'SvelteKit Core',
			description: 'Build pages, protect data, handle form actions, ship production routes.',
			lessons: 18,
			level: 'Beginner',
			accent: 'bg-cyan-300',
			glow: 'bg-cyan-300/20'
		},
		{
			title: 'Drizzle + Neon',
			description: 'Model course data with strict schemas, migrations, and safe query flow.',
			lessons: 14,
			level: 'Intermediate',
			accent: 'bg-emerald-300',
			glow: 'bg-emerald-300/20'
		},
		{
			title: 'Auth To Admin',
			description: 'Session guards, admin checks, and failure paths that do not leak state.',
			lessons: 12,
			level: 'Practical',
			accent: 'bg-rose-300',
			glow: 'bg-rose-300/20'
		}
	];
</script>

<svelte:head>
	<title>Courses | Course Forge</title>
</svelte:head>

<section class="mx-auto max-w-3xl space-y-3 text-center">
	<p class="text-zinc-500">Catalog</p>
	<h1 class="text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">Pick next course.</h1>
	<p class="text-zinc-400">Static starter catalog now. Database-backed courses come next slice.</p>
</section>

<section class="mt-10 grid gap-4 md:grid-cols-2">
	{#each courses as course}
		<article
			class="soft-panel group relative overflow-hidden rounded-[2rem] p-5 transition hover:-translate-y-0.5 hover:border-white/15"
		>
			<div
				class={`absolute top-8 -left-8 size-28 rounded-[2rem] ${course.glow} blur-2xl transition group-hover:opacity-80`}
			></div>
			<div class="relative flex gap-5">
				<div class="grid size-20 shrink-0 place-items-center rounded-[1.55rem] bg-black/22">
					<span
						class={`grid size-11 place-items-center rounded-[1rem] ${course.accent} text-zinc-950 shadow-lg shadow-black/30`}
					>
						<Icon icon="lucide:book-marked" width="22" height="22" />
					</span>
				</div>
				<div class="min-w-0 space-y-3">
					<div>
						<h2 class="text-xl font-bold text-white">{course.title}</h2>
						<p class="mt-1 leading-6 text-zinc-500">{course.description}</p>
					</div>
					<div class="flex flex-wrap gap-2 text-sm text-zinc-300">
						<span class="rounded-full bg-white/7 px-3 py-1">{course.lessons} lessons</span>
						<span class="rounded-full bg-white/7 px-3 py-1">{course.level}</span>
					</div>
				</div>
			</div>
		</article>
	{/each}
</section>
