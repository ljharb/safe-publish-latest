'use strict';

const test = require('tape');
const path = require('path');
const { execFile } = require('child_process');

const bin = path.join(__dirname, '..', 'bin', 'safe-publish-latest.mjs');
const { version } = require('../package.json');

/** @param {string} command @param {string | undefined} tag @param {string} [cwd] @param {string[]} [args] */
function run(command, tag, cwd = path.join(__dirname, '..'), args = []) {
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
				...args,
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

	t.test('package.json without a name', async (st) => {
		const { code, stdout, stderr } = await run('publish', undefined, path.join(__dirname, 'fixtures', 'no-name'));
		st.equal(code, 1, 'exits with an error');
		st.equal(stdout, '', 'does not run the checks');
		st.equal(stderr, 'Error: package name is required\n', 'explains the failure');
	});

	t.test('package.json with an invalid version', async (st) => {
		const { code, stdout, stderr } = await run('publish', undefined, path.join(__dirname, 'fixtures', 'invalid-version'));
		st.equal(code, 2, 'exits with an error');
		st.equal(stdout, '', 'does not run the checks');
		st.equal(stderr, 'Error: package version "not-a-version" is invalid.\n', 'explains the failure');
	});

	t.test('--force-in-publish', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo', undefined, [
			'--force-in-publish',
		]);
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, 'Non-latest dist-tag detected.\nPublish away!\n', 'runs the checks outside of a publish');
		st.equal(stderr, '', 'no warnings');
	});

	t.test('--no-force-in-publish after --force-in-publish', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo', undefined, [
			'--force-in-publish',
			'--no-force-in-publish',
		]);
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, '', 'the last one wins, so the checks do not run');
		st.equal(stderr, 'Detected non-install and non-publish: exiting.\n', 'warns');
	});

	t.test('--force-in-publish after --no-force-in-publish', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo', undefined, [
			'--no-force-in-publish',
			'--force-in-publish',
		]);
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, 'Non-latest dist-tag detected.\nPublish away!\n', 'the last one wins, so the checks run');
		st.equal(stderr, '', 'no warnings');
	});

	t.test('--force-in-publish with a value', async (st) => {
		const { code, stdout, stderr } = await run('publish', 'foo', undefined, [
			'--force-in-publish=true',
		]);
		st.equal(code, 1, 'exits with an error');
		st.doesNotMatch(stdout, /Publish away!/, 'does not run the checks');
		st.match(stderr, /Option '--force-in-publish' does not take an argument/, 'reports the invalid value');
	});

	t.test('--help', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo', undefined, [
			'--help',
		]);
		st.equal(code, 0, 'exits successfully');
		st.match(stdout, /^Usage: safe-publish-latest \[options\]\n/, 'prints usage');
		st.match(stdout, /--\[no-\]force-in-publish {2}force "in publish" check to pass\n/, 'describes `--force-in-publish`');
		st.equal(stderr, '', 'no warnings');
	});

	t.test('--version', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo', undefined, [
			'--version',
		]);
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, `v${version}\n`, 'prints the version');
		st.equal(stderr, '', 'no warnings');
	});

	t.test('unknown option', async (st) => {
		const { code, stdout, stderr } = await run('publish', 'foo', undefined, [
			'--bogus',
		]);
		st.equal(code, 1, 'exits with an error');
		st.doesNotMatch(stdout, /Publish away!/, 'does not run the checks');
		st.match(stderr, /Unknown option '--bogus'/, 'reports the unknown option');
	});

	t.test('non-publish command', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo');
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, '', 'does not run the checks');
		st.equal(stderr, 'Detected non-install and non-publish: exiting.\n', 'warns');
	});

	t.end();
});
