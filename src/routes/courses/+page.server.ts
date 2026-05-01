import { getProgressByCourse, getPublishedCourses } from '$lib/server/course-data';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const courses = await getPublishedCourses();
	return {
		courses,
		progressByCourse: Object.fromEntries(await getProgressByCourse(event.locals.user?.id, courses))
	};
};
