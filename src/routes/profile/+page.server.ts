import { redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { getProgressByCourse, getPublishedCourses } from '$lib/server/course-data';
import { db } from '$lib/server/db';
import { enrollments } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, '/login');
	}
	const courses = await getPublishedCourses();
	const progressByCourse = await getProgressByCourse(event.locals.user.id, courses);
	const userEnrollments = await db.query.enrollments.findMany({
		where: eq(enrollments.userId, event.locals.user.id)
	});
	const enrolledCourseIds = new Set(userEnrollments.map((enrollment) => enrollment.courseId));
	const enrolledCourses = courses.filter((course) => enrolledCourseIds.has(course.id));
	const lessonTotals = [...progressByCourse.values()].reduce(
		(totals, progress) => ({
			completed: totals.completed + progress.completedCount,
			total: totals.total + progress.totalCount
		}),
		{ completed: 0, total: 0 }
	);

	return {
		user: event.locals.user,
		stats: {
			lessonTotals,
			enrolledCount: enrolledCourses.length,
			activeCourse: enrolledCourses[0]?.title ?? 'None'
		},
		enrolledCourses: enrolledCourses.map((course) => ({
			id: course.id,
			slug: course.slug,
			title: course.title,
			description: course.description,
			progress: progressByCourse.get(course.id) ?? { completedCount: 0, totalCount: 0, percent: 0 }
		}))
	};
};
