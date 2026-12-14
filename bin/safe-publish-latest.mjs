#!/usr/bin/env node

import pargs from 'pargs';

const { help, values } = await pargs(import.meta.filename, {
	negation: 'last-wins',
	options: {
		'force-in-publish': {
			default: false,
			description: 'force "in publish" check to pass',
			type: 'boolean',
		},
	},
});

await help();

import path from 'path';
import { readFile } from 'fs/promises';

import inPub from 'in-publish';
import semver from 'semver';

import getLatestError from '../getLatestError.js';

// `npm stage publish` runs publish lifecycle scripts with `npm_command` set to `stage`
const inPublish = values['force-in-publish'] || inPub.inPublish() || process.env.npm_command === 'stage';
const inInstall = inPub.inInstall();

if (!inInstall && !inPublish) {
	console.warn('Detected non-install and non-publish: exiting.');
}
if (!inPublish) {
	process.exit(0);
}

const { name, version } = JSON.parse(await readFile(path.join(process.cwd(), 'package.json'), 'utf8'));
if (!name) {
	console.error('Error: package name is required');
	process.exit(1);
}

if (semver.valid(version)) {
	getLatestError(name, version).then((message) => {
		console.log(`${message}\nPublish away!`);
		process.exit(0);
	}).catch((errors) => {
		console.error([].concat(errors).join('\n'));
		process.exitCode = 3;
	});
} else {
	console.error(`Error: package version "${version}" is invalid.`);
	process.exitCode = 2;
}
