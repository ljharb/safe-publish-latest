declare module 'mock-env' {
	export function morph<T>(
		callback: () => T,
		setInEnv?: Record<string, string | undefined> | null,
		removeFromEnv?: string[],
	): T;
}
