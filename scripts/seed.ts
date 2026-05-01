import { neon } from '@neondatabase/serverless';
import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '../src/lib/server/db/schema';
import { courses, lessons, modules } from '../src/lib/server/db/schema';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

const db = drizzle(neon(process.env.DATABASE_URL), { schema });

const seedCourses = [
	{
		slug: 'sveltekit-core',
		title: 'SvelteKit Core',
		description: 'Build pages, protect data, handle form actions, and ship production routes.',
		modules: [
			{
				title: 'Foundations',
				lessons: ['Routing basics', 'Server load data', 'Form actions']
			},
			{
				title: 'Production flow',
				lessons: ['Auth guards', 'Error states', 'Deploy checks']
			}
		]
	},
	{
		slug: 'drizzle-neon',
		title: 'Drizzle + Neon',
		description: 'Model course data with strict schemas, migrations, and safe query flow.',
		modules: [
			{
				title: 'Schema design',
				lessons: ['Tables and relations', 'Indexes and constraints', 'Migrations']
			},
			{
				title: 'Queries',
				lessons: ['Read models', 'Mutations', 'Empty states']
			}
		]
	},
	{
		slug: 'auth-to-admin',
		title: 'Auth To Admin',
		description: 'Session guards, admin checks, and failure paths that do not leak state.',
		modules: [
			{
				title: 'Access control',
				lessons: ['Session loading', 'Admin roles', 'Logout flow']
			}
		]
	}
];

for (const courseSeed of seedCourses) {
	const existing = await db.query.courses.findFirst({ where: eq(courses.slug, courseSeed.slug) });
	if (existing) continue;

	const [course] = await db
		.insert(courses)
		.values({
			slug: courseSeed.slug,
			title: courseSeed.title,
			description: courseSeed.description,
			published: true
		})
		.returning();

	for (const [moduleIndex, moduleSeed] of courseSeed.modules.entries()) {
		const [module] = await db
			.insert(modules)
			.values({ courseId: course.id, title: moduleSeed.title, order: moduleIndex + 1 })
			.returning();

		await db.insert(lessons).values(
			moduleSeed.lessons.map((title, lessonIndex) => ({
				moduleId: module.id,
				title,
				contentPath: `lessons/${courseSeed.slug}/${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svx`,
				order: lessonIndex + 1
			}))
		);
	}
}

console.log('Seed complete');
