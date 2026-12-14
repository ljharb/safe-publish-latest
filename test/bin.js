'use strict';

const test = require('tape');
const path = require('path');
const { execFile } = require('child_process');

const bin = path.join(__dirname, '..', 'bin', 'safe-publish-latest');

/** @param {string} command @param {string | undefined} tag @param {string} [cwd] */
function run(command, tag, cwd = path.join(__dirname, '..')) {
	/** @type {NodeJS.ProcessEnv} */
	const fullEnv = {
		...process.env,
		npm_command: command, // eslint-disable-line camelcase
		npm_config_tag: tag, // eslint-disable-line camelcase
	};
	if (typeof tag === 'undefined') {
		delete fullEnv.npm_config_tag;
	}
	delete fullEnv.npm_config_argv;
	delete fullEnv.PUBLISH_LATEST_DANGEROUSLY;

	return new Promise((resolve) => {
		execFile(
			process.execPath,
			[
				bin,
			],
			{ cwd, env: fullEnv },
			(error, stdout, stderr) => {
				resolve({
					code: error ? error.code : 0,
					stdout,
					stderr,
				});
			},
		);
	});
}

test('bin', (t) => {
	t.test('npm publish', async (st) => {
		const { code, stdout, stderr } = await run('publish', 'foo');
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, 'Non-latest dist-tag detected.\nPublish away!\n', 'runs the checks');
		st.equal(stderr, '', 'no warnings');
	});

	t.test('npm stage publish', async (st) => {
		const { code, stdout, stderr } = await run('stage', 'foo');
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, 'Non-latest dist-tag detected.\nPublish away!\n', 'runs the checks');
		st.equal(stderr, '', 'no warnings');
	});

	t.test('npm publish of a version earlier than "latest"', async (st) => {
		const { code, stdout, stderr } = await run('publish', undefined, path.join(__dirname, 'fixtures', 'earlier'));
		st.equal(code, 3, 'exits with an error');
		st.equal(stdout, '', 'does not say to publish away');
		st.match(
			stderr,
			/^Attempting to publish v0\.0\.5 as "latest", but it is not later than v0\.0\.8\.\n/,
			'explains the failure',
		);
	});

	t.test('npm stage publish of a prerelease version', async (st) => {
		const { code, stdout, stderr } = await run('stage', undefined, path.join(__dirname, 'fixtures', 'prerelease'));
		st.equal(code, 3, 'exits with an error');
		st.equal(stdout, '', 'does not say to publish away');
		st.match(
			stderr,
			/^Attempting to publish v9999\.0\.0-pre\.0 as "latest", but it is a prerelease version\.\n/,
			'explains the failure',
		);
	});

	t.test('non-publish command', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo');
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, '', 'does not run the checks');
		st.equal(stderr, 'Detected non-install and non-publish: exiting.\n', 'warns');
	});

	t.end();
});
