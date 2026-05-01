import { fail, redirect } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { getLessonContext } from '$lib/server/course-data';
import { db } from '$lib/server/db';
import { lessonProgress } from '$lib/server/db/schema';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) return redirect(302, '/login');

	return getLessonContext(event.params.slug, event.params.lessonId, event.locals.user.id);
};

export const actions: Actions = {
	complete: async (event) => {
		if (!event.locals.user) return redirect(302, '/login');

		const context = await getLessonContext(
			event.params.slug,
			event.params.lessonId,
			event.locals.user.id
		);

		if (context.completed) return fail(409, { message: 'Lesson already completed' });

		await db.insert(lessonProgress).values({
			userId: event.locals.user.id,
			lessonId: event.params.lessonId
		});

		return { message: 'Lesson complete' };
	},
	reopen: async (event) => {
		if (!event.locals.user) return redirect(302, '/login');

		await db
			.delete(lessonProgress)
			.where(
				and(
					eq(lessonProgress.lessonId, event.params.lessonId),
					eq(lessonProgress.userId, event.locals.user.id)
				)
			);
		return { message: 'Lesson marked incomplete' };
	}
};
