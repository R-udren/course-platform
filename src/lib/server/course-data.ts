import { error } from '@sveltejs/kit';
import { and, asc, eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { courses, enrollments, lessonProgress, lessons, modules } from '$lib/server/db/schema';

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function toSlug(value: string) {
	return value
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export async function getPublishedCourses() {
	return db.query.courses.findMany({
		where: eq(courses.published, true),
		orderBy: [asc(courses.createdAt)],
		with: {
			modules: {
				orderBy: [asc(modules.order)],
				with: { lessons: { orderBy: [asc(lessons.order)] } }
			}
		}
	});
}

export async function getCourseBySlug(slug: string, includeUnpublished = false) {
	const course = await db.query.courses.findFirst({
		where: includeUnpublished
			? eq(courses.slug, slug)
			: and(eq(courses.slug, slug), eq(courses.published, true)),
		with: {
			modules: {
				orderBy: [asc(modules.order)],
				with: { lessons: { orderBy: [asc(lessons.order)] } }
			}
		}
	});

	if (!course) error(404, 'Course not found');
	return course;
}

export async function getLessonContext(courseSlug: string, lessonId: string, userId: string) {
	const course = await getCourseBySlug(courseSlug);
	const enrollment = await db.query.enrollments.findFirst({
		where: and(eq(enrollments.courseId, course.id), eq(enrollments.userId, userId))
	});

	if (!enrollment) error(403, 'Enroll before opening lessons');

	const flatLessons = course.modules.flatMap((module) =>
		module.lessons.map((lesson) => ({ ...lesson, moduleTitle: module.title }))
	);
	const lessonIndex = flatLessons.findIndex((lesson) => lesson.id === lessonId);

	if (lessonIndex === -1) error(404, 'Lesson not found');

	const completedRows = await db.query.lessonProgress.findMany({
		where: eq(lessonProgress.userId, userId)
	});
	const completedLessonIds = new Set(completedRows.map((row) => row.lessonId));

	return {
		course,
		lesson: flatLessons[lessonIndex],
		previousLesson: flatLessons[lessonIndex - 1] ?? null,
		nextLesson: flatLessons[lessonIndex + 1] ?? null,
		completed: completedLessonIds.has(lessonId)
	};
}
