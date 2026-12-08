export default {
	fetch(request, env) {
		return env.ASSETS.fetch(request);
	},
	async scheduled(controller, env) {
		const response = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' });
		if (!response.ok) throw new Error(`Deploy hook responded ${response.status}`);
	}
};
