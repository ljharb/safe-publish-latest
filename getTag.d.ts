/** Returns the dist-tag being published to: `npm_config_tag`, or `'latest'` if it is not set. */
declare function getTag(): string;

export = getTag;
