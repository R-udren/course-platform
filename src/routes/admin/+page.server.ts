import { fail } from '@sveltejs/kit';
import { asc, eq } from 'drizzle-orm';
import { slugPattern, toSlug } from '$lib/server/course-data';
import { requireAdmin } from '$lib/server/authz';
import { db } from '$lib/server/db';
import { courses, lessons, modules } from '$lib/server/db/schema';
import type { Actions, PageServerLoad } from './$types';

function readString(formData: FormData, name: string) {
	return formData.get(name)?.toString().trim() ?? '';
}

function readOrder(formData: FormData) {
	const value = Number.parseInt(readString(formData, 'order'), 10);
	return Number.isFinite(value) && value >= 0 ? value : null;
}

export const load: PageServerLoad = async (event) => {
	requireAdmin(event.locals.user);

	return {
		courses: await db.query.courses.findMany({
			orderBy: [asc(courses.createdAt)],
			with: {
				modules: {
					orderBy: [asc(modules.order)],
					with: { lessons: { orderBy: [asc(lessons.order)] } }
				}
			}
		})
	};
};

export const actions: Actions = {
	createCourse: async (event) => {
		requireAdmin(event.locals.user);
		const formData = await event.request.formData();
		const title = readString(formData, 'title');
		const slug = readString(formData, 'slug') || toSlug(title);
		const description = readString(formData, 'description');
		const imageUrl = readString(formData, 'imageUrl') || null;
		const published = formData.get('published') === 'on';

		if (!title || !description || !slugPattern.test(slug)) {
			return fail(400, { message: 'Title, description, and valid slug required' });
		}

		await db.insert(courses).values({ title, slug, description, imageUrl, published });
		return { message: 'Course created' };
	},
	updateCourse: async (event) => {
		requireAdmin(event.locals.user);
		const formData = await event.request.formData();
		const id = readString(formData, 'id');
		const title = readString(formData, 'title');
		const slug = readString(formData, 'slug');
		const description = readString(formData, 'description');
		const imageUrl = readString(formData, 'imageUrl') || null;
		const published = formData.get('published') === 'on';

		if (!id || !title || !description || !slugPattern.test(slug)) {
			return fail(400, { message: 'Course update has invalid fields' });
		}

		await db
			.update(courses)
			.set({ title, slug, description, imageUrl, published })
			.where(eq(courses.id, id));
		return { message: 'Course updated' };
	},
	deleteCourse: async (event) => {
		requireAdmin(event.locals.user);
		const id = readString(await event.request.formData(), 'id');
		if (!id) return fail(400, { message: 'Course id required' });

		await db.delete(courses).where(eq(courses.id, id));
		return { message: 'Course deleted' };
	},
	createModule: async (event) => {
		requireAdmin(event.locals.user);
		const formData = await event.request.formData();
		const courseId = readString(formData, 'courseId');
		const title = readString(formData, 'title');
		const order = readOrder(formData);

		if (!courseId || !title || order === null) {
			return fail(400, { message: 'Module course, title, and non-negative order required' });
		}

		await db.insert(modules).values({ courseId, title, order });
		return { message: 'Module created' };
	},
	deleteModule: async (event) => {
		requireAdmin(event.locals.user);
		const id = readString(await event.request.formData(), 'id');
		if (!id) return fail(400, { message: 'Module id required' });

		await db.delete(modules).where(eq(modules.id, id));
		return { message: 'Module deleted' };
	},
	updateModule: async (event) => {
		requireAdmin(event.locals.user);
		const formData = await event.request.formData();
		const id = readString(formData, 'id');
		const title = readString(formData, 'title');
		const order = readOrder(formData);

		if (!id || !title || order === null) {
			return fail(400, { message: 'Module update has invalid fields' });
		}

		await db.update(modules).set({ title, order }).where(eq(modules.id, id));
		return { message: 'Module updated' };
	},
	createLesson: async (event) => {
		requireAdmin(event.locals.user);
		const formData = await event.request.formData();
		const moduleId = readString(formData, 'moduleId');
		const title = readString(formData, 'title');
		const contentPath = readString(formData, 'contentPath');
		const videoUrl = readString(formData, 'videoUrl') || null;
		const order = readOrder(formData);

		if (!moduleId || !title || !contentPath || order === null) {
			return fail(400, { message: 'Lesson module, title, content path, and order required' });
		}

		await db.insert(lessons).values({ moduleId, title, contentPath, videoUrl, order });
		return { message: 'Lesson created' };
	},
	deleteLesson: async (event) => {
		requireAdmin(event.locals.user);
		const id = readString(await event.request.formData(), 'id');
		if (!id) return fail(400, { message: 'Lesson id required' });

		await db.delete(lessons).where(eq(lessons.id, id));
		return { message: 'Lesson deleted' };
	},
	updateLesson: async (event) => {
		requireAdmin(event.locals.user);
		const formData = await event.request.formData();
		const id = readString(formData, 'id');
		const title = readString(formData, 'title');
		const contentPath = readString(formData, 'contentPath');
		const videoUrl = readString(formData, 'videoUrl') || null;
		const order = readOrder(formData);

		if (!id || !title || !contentPath || order === null) {
			return fail(400, { message: 'Lesson update has invalid fields' });
		}

		await db.update(lessons).set({ title, contentPath, videoUrl, order }).where(eq(lessons.id, id));
		return { message: 'Lesson updated' };
	}
};
