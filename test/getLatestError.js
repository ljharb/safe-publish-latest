'use strict';

const test = require('tape');
const path = require('path');
const { morph } = require('mock-env');

/** @typedef {Record<string, string | undefined> | null} Env */
/** @typedef {(t: import('tape').Test) => Promise<void>} TestFn */

/** @type {<T>(callback: () => T, env: Env) => Promise<T>} */
const mockEnv = async (callback, env) => new Promise((resolve) => {
	resolve(morph(callback, env));
});

const getLatestError = require('../');
const fakeTag = require('./_fakeTag');

/** @param {() => Promise<string>} fn @param {Env} env @param {string} expected @returns {TestFn} */
function testResult(fn, env, expected) {
	return async (t) => {
		const result = await mockEnv(
			fn,
			env,
		);
		t.equal(result, expected);
	};
}

/** @param {() => Promise<string>} fn @param {Env} env @param {unknown} expected @returns {TestFn} */
function testError(fn, env, expected) {
	return async (t) => mockEnv(fn, env).then(
		(result) => {
			t.fail(`expected a rejection, but it resolved with ${JSON.stringify(result)}`);
		},
		(e) => {
			t.deepEqual(e, expected);
		},
	);
}

test('getLatestError', (t) => {
	t.test('env var override', testResult(
		// @ts-expect-error name and version are unused in this case
		() => getLatestError(null, null),
		{ PUBLISH_LATEST_DANGEROUSLY: 'true' },
		'$PUBLISH_LATEST_DANGEROUSLY override enabled.',
	));

	t.test('non-"latest" tag', testResult(
		// @ts-expect-error name and version are unused in this case
		() => getLatestError(null, null),
		fakeTag('anything but latest'),
		'Non-latest dist-tag detected.',
	));

	t.test('"latest" tag', async (st) => {
		const latest = fakeTag('latest');

		st.test('when the package has no non-prerelease versions', testResult(
			() => getLatestError('abcde', '1.0.2'),
			latest,
			'No non-prerelease versions detected.',
		));

		st.test('when the package has no non-prerelease versions', testResult(
			() => getLatestError('abcde', '1.0.2'),
			latest,
			'No non-prerelease versions detected.',
		));

		st.test('with a later version', testResult(
			() => getLatestError('def', '9999.0.0'),
			latest,
			'v9999.0.0 is later than v0.0.8.',
		));

		st.test('with an earlier version', testError(
			() => getLatestError('def', '0.0.5'),
			latest,
			[
				'Attempting to publish v0.0.5 as "latest", but it is not later than v0.0.8.',
				'\nPossible Solutions:',
				'\t1) Provide a dist-tag: `npm publish --tag=backport`, for example',
				'\t2) Use the very dangerous override: `PUBLISH_LATEST_DANGEROUSLY=true npm publish`',
			],
		));

		st.test('with an existing version', testError(
			() => getLatestError('def', '0.0.8'),
			latest,
			'Attempting to publish already-published version v0.0.8.',
		));

		st.test('with a later prerelease version', testError(
			() => getLatestError('def', '9999.0.0-prerelease.0'),
			latest,
			[
				'Attempting to publish v9999.0.0-prerelease.0 as "latest", but it is a prerelease version.',
				'\nPossible Solutions:',
				'\t1) Provide a dist-tag: `npm publish --tag=backport`, for example',
				'\t2) Use the very dangerous override: `PUBLISH_LATEST_DANGEROUSLY=true npm publish`',
			],
		));

		st.test('with an earlier prerelease version', testError(
			() => getLatestError('def', '0.0.4-prerelease.0'),
			latest,
			[
				'Attempting to publish v0.0.4-prerelease.0 as "latest", but it is a prerelease version.',
				'\nPossible Solutions:',
				'\t1) Provide a dist-tag: `npm publish --tag=backport`, for example',
				'\t2) Use the very dangerous override: `PUBLISH_LATEST_DANGEROUSLY=true npm publish`',
			],
		));
	});

	t.test('nonexistent but valid package name', testResult(
		() => getLatestError('abcdef123', '1.0.0'),
		null,
		'v1.0.0 is the first version published.',
	));

	t.test('nonexistent but valid scoped package name', testResult(
		() => getLatestError('@ljharb/abcdef123', '1.0.0'),
		null,
		'v1.0.0 is the first version published.',
	));

	t.end();
});

/** @param {string} fixture @returns {Env} */
function fakeNpm(fixture) {
	return {
		...fakeTag('latest'),
		PATH: [
			path.join(__dirname, 'fixtures', fixture),
			process.env.PATH,
		].join(path.delimiter),
	};
}

test('getLatestError: npm failures', (t) => {
	t.test('when `npm info` fails with something other than a 404', async (st) => {
		const e = await mockEnv(() => getLatestError('def', '1.0.0'), fakeNpm('npm-error')).then(
			(result) => st.fail(`expected a rejection, but it resolved with ${JSON.stringify(result)}`),
			(err) => err,
		);
		st.ok(Array.isArray(e), 'rejects with an array');
		st.equal(e[0], 'Error fetching package versions:', 'explains the failure');
		st.ok(e[1] instanceof Error, 'includes the error');
		st.match(String(e[1]), /npm error code E500/, 'the error includes the output from npm');
	});

	t.test('when `npm info` does not output JSON', async (st) => {
		const e = await mockEnv(() => getLatestError('def', '1.0.0'), fakeNpm('npm-invalid-json')).then(
			(result) => st.fail(`expected a rejection, but it resolved with ${JSON.stringify(result)}`),
			(err) => err,
		);
		st.ok(Array.isArray(e), 'rejects with an array');
		st.equal(e[0], 'Error parsing JSON from npm', 'explains the failure');
		st.ok(e[1] instanceof SyntaxError, 'includes the parse error');
	});

	t.end();
});
