import { u as useState, a as useRequestFetch, $ as $fetch$2, n as navigateTo } from '../virtual/entry.mjs';

//#region app/composables/useAdminAuth.ts
function useAdminAuth() {
	const isAdminAuthenticated = useState("admin-authenticated", () => false);
	const adminEmail = useState("admin-email", () => null);
	const requestFetch = useRequestFetch();
	async function refresh() {
		const data = await requestFetch("/api/admin/session");
		isAdminAuthenticated.value = data.authenticated;
		adminEmail.value = data.email;
	}
	async function logout() {
		await $fetch$2("/api/admin/auth/iam/logout", { method: "POST" });
		isAdminAuthenticated.value = false;
		adminEmail.value = null;
		await navigateTo("/admin/login");
	}
	return {
		isAdminAuthenticated,
		adminEmail,
		refresh,
		logout
	};
}

export { useAdminAuth as u };
//# sourceMappingURL=useAdminAuth-BFUgyV-g.mjs.map
