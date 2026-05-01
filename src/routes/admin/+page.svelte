<script lang="ts">
	import { enhance } from '$app/forms';
	import Icon from '@iconify/svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head>
	<title>Admin | Course Forge</title>
</svelte:head>

<section class="mx-auto max-w-3xl space-y-3 text-center">
	<p class="text-zinc-500">Admin</p>
	<h1 class="text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">Manage courses.</h1>
	<p class="text-zinc-400">Create courses, modules, lessons, and publish when ready.</p>
</section>

{#if form?.message}
	<p class="soft-panel mt-6 p-4 text-center text-sm text-zinc-300">{form.message}</p>
{/if}

<section class="soft-panel mt-8 p-5">
	<h2 class="text-xl font-black text-white">New course</h2>
	<form method="POST" action="?/createCourse" class="mt-4 grid gap-3" use:enhance>
		<input class="field" name="title" placeholder="Title" required />
		<input class="field" name="slug" placeholder="slug-auto-if-empty" />
		<textarea class="field min-h-28" name="description" placeholder="Description" required
		></textarea>
		<input class="field" name="imageUrl" placeholder="Image URL optional" />
		<label class="flex items-center gap-2 text-sm text-zinc-300">
			<input name="published" type="checkbox" />
			Published
		</label>
		<button class="button-primary inline-flex items-center justify-center gap-2 px-4 py-3">
			Create course
			<Icon icon="lucide:plus" width="18" height="18" />
		</button>
	</form>
</section>

<section class="mt-6 space-y-4">
	{#if data.courses.length === 0}
		<div class="soft-panel p-6 text-center text-zinc-400">No courses yet.</div>
	{:else}
		{#each data.courses as course (course.id)}
			<article class="soft-panel space-y-5 p-5">
				<div class="flex flex-wrap items-start justify-between gap-3">
					<div>
						<h2 class="text-2xl font-black text-white">{course.title}</h2>
						<p class="text-sm text-zinc-500">
							/{course.slug} · {course.published ? 'published' : 'draft'}
						</p>
					</div>
					<form method="POST" action="?/deleteCourse" use:enhance>
						<input type="hidden" name="id" value={course.id} />
						<button class="button-muted px-3 py-2 text-sm text-rose-100">Delete</button>
					</form>
				</div>

				<form method="POST" action="?/updateCourse" class="grid gap-3" use:enhance>
					<input type="hidden" name="id" value={course.id} />
					<input class="field" name="title" value={course.title} required />
					<input class="field" name="slug" value={course.slug} required />
					<textarea class="field min-h-24" name="description" required
						>{course.description}</textarea
					>
					<input class="field" name="imageUrl" value={course.imageUrl ?? ''} />
					<label class="flex items-center gap-2 text-sm text-zinc-300">
						<input name="published" type="checkbox" checked={course.published} />
						Published
					</label>
					<button class="button-primary px-4 py-2">Save course</button>
				</form>

				<div class="rounded-[18px] border border-white/8 bg-black/10 p-4">
					<h3 class="font-black text-white">Add module</h3>
					<form
						method="POST"
						action="?/createModule"
						class="mt-3 grid gap-3 md:grid-cols-[1fr_7rem_auto]"
						use:enhance
					>
						<input type="hidden" name="courseId" value={course.id} />
						<input class="field" name="title" placeholder="Module title" required />
						<input
							class="field"
							name="order"
							type="number"
							min="0"
							value={course.modules.length + 1}
							required
						/>
						<button class="button-muted px-4 py-2">Add</button>
					</form>
				</div>

				{#each course.modules as module (module.id)}
					<div class="rounded-[18px] border border-white/8 bg-white/[0.03] p-4">
						<div class="flex flex-wrap items-center justify-between gap-3">
							<form
								method="POST"
								action="?/updateModule"
								class="grid flex-1 gap-3 md:grid-cols-[1fr_7rem_auto]"
								use:enhance
							>
								<input type="hidden" name="id" value={module.id} />
								<input class="field" name="title" value={module.title} required />
								<input
									class="field"
									name="order"
									type="number"
									min="0"
									value={module.order}
									required
								/>
								<button class="button-muted px-4 py-2">Save module</button>
							</form>
							<form method="POST" action="?/deleteModule" use:enhance>
								<input type="hidden" name="id" value={module.id} />
								<button class="text-sm font-bold text-rose-100">Delete module</button>
							</form>
						</div>

						<form method="POST" action="?/createLesson" class="mt-4 grid gap-3" use:enhance>
							<input type="hidden" name="moduleId" value={module.id} />
							<input class="field" name="title" placeholder="Lesson title" required />
							<input class="field" name="contentPath" placeholder="lessons/intro.svx" required />
							<input class="field" name="videoUrl" placeholder="Video URL optional" />
							<input
								class="field"
								name="order"
								type="number"
								min="0"
								value={module.lessons.length + 1}
								required
							/>
							<button class="button-muted px-4 py-2">Add lesson</button>
						</form>

						{#if module.lessons.length > 0}
							<div class="mt-4 space-y-2">
								{#each module.lessons as lesson (lesson.id)}
									<div class="rounded-[14px] bg-black/15 p-3 text-sm text-zinc-300">
										<form method="POST" action="?/updateLesson" class="grid gap-2" use:enhance>
											<input type="hidden" name="id" value={lesson.id} />
											<div class="grid gap-2 md:grid-cols-[1fr_7rem]">
												<input class="field" name="title" value={lesson.title} required />
												<input
													class="field"
													name="order"
													type="number"
													min="0"
													value={lesson.order}
													required
												/>
											</div>
											<input class="field" name="contentPath" value={lesson.contentPath} required />
											<input class="field" name="videoUrl" value={lesson.videoUrl ?? ''} />
											<button class="button-muted px-3 py-2">Save lesson</button>
										</form>
										<form method="POST" action="?/deleteLesson" use:enhance>
											<input type="hidden" name="id" value={lesson.id} />
											<button class="mt-2 font-bold text-rose-100">Delete lesson</button>
										</form>
									</div>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
			</article>
		{/each}
	{/if}
</section>
