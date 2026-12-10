'use strict';

const test = require('tape');
const path = require('path');
const { execFile } = require('child_process');

const bin = path.join(__dirname, '..', 'bin', 'safe-publish-latest');

function run(command, tag) {
	const fullEnv = {
		...process.env,
		npm_command: command, // eslint-disable-line camelcase
		npm_config_tag: tag, // eslint-disable-line camelcase
	};
	delete fullEnv.npm_config_argv;
	delete fullEnv.PUBLISH_LATEST_DANGEROUSLY;

	return new Promise((resolve) => {
		execFile(
			process.execPath,
			[
				bin,
			],
			{ cwd: path.join(__dirname, '..'), env: fullEnv },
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

	t.test('non-publish command', async (st) => {
		const { code, stdout, stderr } = await run('run-script', 'foo');
		st.equal(code, 0, 'exits successfully');
		st.equal(stdout, '', 'does not run the checks');
		st.equal(stderr, 'Detected non-install and non-publish: exiting.\n', 'warns');
	});

	t.end();
});
