import { error, redirect } from '@sveltejs/kit';
import { isAdminUser } from '$lib/authz';

export function requireAdmin(user: App.Locals['user']) {
	if (!user) redirect(302, '/login');
	if (!isAdminUser(user)) error(403, 'Admin only');
}
