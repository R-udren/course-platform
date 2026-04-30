# Course Platform Agent Notes

## Project

Course platform. Students browse courses, track lesson progress, take quizzes. Admins manage content.

## Stack

- SvelteKit 2 + Svelte 5 runes. No legacy stores.
- TypeScript strict. Type things.
- Tailwind CSS v4. Config in CSS `@theme`, no `tailwind.config.js`.
- Better Auth `~1.6.9` with admin plugin.
- Neon PostgreSQL + Drizzle ORM.
- mdsvex `.svx` lesson content.
- Iconify icons only. Never inline SVG/Emojies.
- AutoAnimate for dynamic lists.
- Use `bun`.

## Commands

- `bun run check` type + Svelte check.
- `bun run lint` Prettier check + ESLint.
- `bun run format` Prettier write.
- `bun run db:push` push schema to Neon dev DB.
- `bun run db:generate` generate migrations.
- `bun run db:migrate` run migrations.
- `bun run auth:schema` regenerate Better Auth schema after auth config changes.

## Code Rules

- Svelte state: `$state`, `$derived`, `$effect`, `$props`.
- Forms: plain SvelteKit actions. No superforms.
- Server env only. Never use private env in client `.svelte`.
- DB schema: UUID primary keys, `createdAt`, cascade deletes where child depends on parent.
- Auth session server-side: `auth.api.getSession({ headers: request.headers })`.
- Admin guard: require `session.user.role === 'admin'`.
- Icons: import `Icon` from `@iconify/svelte`; prefer `lucide:*`.
- Dynamic `{#each}` list changes: use `@formkit/auto-animate`.

## Tables Planned

- `courses`: id, slug, title, description, image_url, published, created_at.
- `modules`: id, course_id, title, order.
- `lessons`: id, module_id, title, content_path, video_url, order.
- `enrollments`: id, user_id, course_id, enrolled_at.
- `lesson_progress`: id, user_id, lesson_id, completed_at.
- `quizzes`: id, lesson_id, question, options, correct_index.
- `quiz_attempts`: id, user_id, quiz_id, answer_index, is_correct, attempted_at.

## Naming

- Files/routes: `kebab-case`.
- Components: `PascalCase.svelte`.
- TS values: `camelCase`.
- TS types: `PascalCase`.
- DB: `snake_case`.

## Finish Rule

Run `bun run check` before done. Run `bun run lint` after code or docs changes.
