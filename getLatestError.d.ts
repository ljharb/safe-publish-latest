/** Resolves with a message if `version` of `name` may be published as "latest"; otherwise rejects with message(s). */
declare function getLatestError(name: string, version: string): Promise<string>;

export = getLatestError;
