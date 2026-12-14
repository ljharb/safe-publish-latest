import ljharb from '@ljharb/eslint-config/flat/node/22';

export default [
	...ljharb,
	{
		rules: {
			'array-bracket-newline': [
				'error',
				{ minItems: 1, multiline: true },
			],
			'array-element-newline': [
				'error',
				{ minItems: 2, multiline: true },
			],
			'func-style': 'off',
			'max-lines-per-function': [
				'error',
				115,
			],
			'no-magic-numbers': [
				'error',
				{
					ignore: [
						0,
						1,
						-1,
					],
				},
			],
			'no-throw-literal': 'warn',
		},
	},
	{
		files: [
			'test/**',
		],
		rules: {
			'max-lines-per-function': 'off',
			'no-magic-numbers': 'off',
		},
	},
	{
		files: [
			'bin/safe-publish-latest.mjs',
		],
		rules: {
			'dot-notation': [
				'error',
				{ allowKeywords: true },
			],
			'newline-per-chained-call': 'off',
			'no-console': 'off',
			'no-magic-numbers': 'warn',
			'no-process-exit': 'off',
		},
	},
	{
		files: [
			'eslint.config.mjs',
		],
		rules: {
			'no-magic-numbers': 'off',
		},
	},
];
