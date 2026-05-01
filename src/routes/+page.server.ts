import { getPublishedCourses } from '$lib/server/course-data';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	courses: await getPublishedCourses()
});
