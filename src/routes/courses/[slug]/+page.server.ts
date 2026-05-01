import { fail, redirect } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { getCourseBySlug } from '$lib/server/course-data';
import { db } from '$lib/server/db';
import { enrollments, lessonProgress } from '$lib/server/db/schema';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const course = await getCourseBySlug(event.params.slug);
	const userId = event.locals.user?.id;
	const enrollment = userId
		? await db.query.enrollments.findFirst({
				where: and(eq(enrollments.userId, userId), eq(enrollments.courseId, course.id))
			})
		: null;
	const progress = userId
		? await db.query.lessonProgress.findMany({ where: eq(lessonProgress.userId, userId) })
		: [];
	const lessonIds = new Set(
		course.modules.flatMap((module) => module.lessons.map((lesson) => lesson.id))
	);
	const completedCount = progress.filter((row) => lessonIds.has(row.lessonId)).length;

	return { course, enrolled: Boolean(enrollment), completedCount };
};

export const actions: Actions = {
	enroll: async (event) => {
		if (!event.locals.user) return redirect(302, `/login`);

		const course = await getCourseBySlug(event.params.slug);
		const existing = await db.query.enrollments.findFirst({
			where: and(eq(enrollments.userId, event.locals.user.id), eq(enrollments.courseId, course.id))
		});

		if (existing) return fail(409, { message: 'Already enrolled' });

		await db.insert(enrollments).values({ userId: event.locals.user.id, courseId: course.id });
		return { message: 'Enrolled' };
	}
};
