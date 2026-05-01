# Course Platform Plan

## Rule

One slice at time. Ship working code. Check before next slice.

## Stack

- SvelteKit 2 + Svelte 5 runes.
- TypeScript strict.
- Tailwind CSS v4.
- Better Auth + admin roles.
- Neon PostgreSQL + Drizzle.
- mdsvex lessons.
- Iconify icons.
- AutoAnimate lists.
- Bun commands only.

## Done Now

- SvelteKit app boots.
- Better Auth wired.
- Demo routes exist.
- DB/auth files exist.
- Slice 1 real shell done.
- Slice 2 course schema/data done.
- Slice 3 course flow done.
- Slice 4 lesson progress done.
- Slice 5 admin done.
- `bun run check` passes.
- `bun run lint` passes.

## Slice 1: Real Shell

- Replace demo-first UX with app shell.
- Add global session load.
- Add header nav: Home, Courses, Login/Profile.
- Add `/login`, `/register`, `/profile` if keeping auth outside demo.
- Logout works.

Done when:

- User can register, login, logout.
- Header changes by auth state.
- Profile blocks guests.
- `bun run check` + `bun run lint` pass.

## Slice 2: Course Data

- Add app schema: courses, modules, lessons, enrollments, lesson_progress.
- Push schema to Neon.
- Seed few courses.
- Homepage shows published courses.
- Add course card.

Done when:

- Courses load from DB.
- Empty DB state handled.
- Published filter works.
- `bun run check` + `bun run lint` pass.

## Slice 3: Course Flow

- Add `/courses`.
- Add `/courses/[slug]`.
- Show modules and lessons.
- Enroll action.
- Progress percent.

Done when:

- Guest can browse.
- Signed-in user can enroll.
- Duplicate enroll blocked.
- Missing course 404s.
- `bun run check` + `bun run lint` pass.

## Slice 4: Lessons

- Add `/courses/[slug]/lessons/[id]`.
- Require enrollment.
- Render mdsvex content.
- Mark complete action.
- Prev/next links.

Done when:

- Unenrolled users blocked.
- Completed lesson saves once.
- Progress updates.
- Missing lesson 404s.
- `bun run check` + `bun run lint` pass.

## Slice 5: Admin

- Add `/admin` guard: `session.user.role === 'admin'`.
- Add course CRUD.
- Add modules CRUD.
- Add lessons CRUD.
- Add publish toggle.

Done when:

- Non-admin blocked.
- Admin can create/edit/delete content.
- Child rows cascade where needed.
- Bad form input rejected.
- `bun run check` + `bun run lint` pass.

## Slice 6: Quizzes

- Add quiz tables and attempts.
- Add quiz component for lessons.
- Store attempts server-side.
- Gate completion on correct answer where lesson has quiz.

Done when:

- Correct answer unlocks complete.
- Wrong answer can retry.
- Attempts saved.
- Bad quiz input rejected.
- `bun run check` + `bun run lint` pass.

## Hard Rules

- No legacy Svelte stores.
- No superforms.
- No private env in client.
- No inline SVG.
- No DB change without migration/push plan.
- No happy-path-only actions.
