import { relations } from 'drizzle-orm';
import { boolean, integer, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';
import { user } from './auth.schema';

export const courses = pgTable(
	'courses',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		slug: text('slug').notNull(),
		title: text('title').notNull(),
		description: text('description').notNull(),
		imageUrl: text('image_url'),
		published: boolean('published').default(false).notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull()
	},
	(table) => [uniqueIndex('courses_slug_idx').on(table.slug)]
);

export const modules = pgTable('modules', {
	id: uuid('id').defaultRandom().primaryKey(),
	courseId: uuid('course_id')
		.notNull()
		.references(() => courses.id, { onDelete: 'cascade' }),
	title: text('title').notNull(),
	order: integer('order').notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

export const lessons = pgTable('lessons', {
	id: uuid('id').defaultRandom().primaryKey(),
	moduleId: uuid('module_id')
		.notNull()
		.references(() => modules.id, { onDelete: 'cascade' }),
	title: text('title').notNull(),
	contentPath: text('content_path').notNull(),
	videoUrl: text('video_url'),
	order: integer('order').notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

export const enrollments = pgTable(
	'enrollments',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		courseId: uuid('course_id')
			.notNull()
			.references(() => courses.id, { onDelete: 'cascade' }),
		enrolledAt: timestamp('enrolled_at').defaultNow().notNull()
	},
	(table) => [uniqueIndex('enrollments_user_course_idx').on(table.userId, table.courseId)]
);

export const lessonProgress = pgTable(
	'lesson_progress',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		lessonId: uuid('lesson_id')
			.notNull()
			.references(() => lessons.id, { onDelete: 'cascade' }),
		completedAt: timestamp('completed_at').defaultNow().notNull()
	},
	(table) => [uniqueIndex('lesson_progress_user_lesson_idx').on(table.userId, table.lessonId)]
);

export const courseRelations = relations(courses, ({ many }) => ({
	modules: many(modules),
	enrollments: many(enrollments)
}));

export const moduleRelations = relations(modules, ({ one, many }) => ({
	course: one(courses, { fields: [modules.courseId], references: [courses.id] }),
	lessons: many(lessons)
}));

export const lessonRelations = relations(lessons, ({ one, many }) => ({
	module: one(modules, { fields: [lessons.moduleId], references: [modules.id] }),
	progress: many(lessonProgress)
}));

export const enrollmentRelations = relations(enrollments, ({ one }) => ({
	user: one(user, { fields: [enrollments.userId], references: [user.id] }),
	course: one(courses, { fields: [enrollments.courseId], references: [courses.id] })
}));

export const lessonProgressRelations = relations(lessonProgress, ({ one }) => ({
	user: one(user, { fields: [lessonProgress.userId], references: [user.id] }),
	lesson: one(lessons, { fields: [lessonProgress.lessonId], references: [lessons.id] })
}));

export * from './auth.schema';
