export type RoleUser = { role?: string | null } | null | undefined;

export function isAdminUser(user: RoleUser) {
	return user?.role === 'admin';
}
