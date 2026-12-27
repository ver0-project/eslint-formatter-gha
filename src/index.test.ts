import type {ESLint} from 'eslint';
import {expect, it, vi} from 'vite-plus/test';
import GHAFormatter from './index.js';

const results: ESLint.LintResult[] = [
	{
		filePath: '/repo/src/a.js',
		messages: [
			// @ts-expect-error -- ESLint types allow only the severities 1 and 2
			{severity: 0, ruleId: 'rule-off', message: 'Severity zero', line: 1, column: 2, endLine: 3, endColumn: 4},
			{severity: 1, ruleId: 'rule-warn', message: 'Severity one', line: 5, column: 6, endLine: 7, endColumn: 8},
			{severity: 2, ruleId: 'rule-error', message: 'Severity two', line: 9, column: 10},
			// @ts-expect-error -- ESLint types allow only the severities 1 and 2
			{severity: 3, ruleId: 'rule-unknown', message: 'Severity three', line: 11, column: 12},
			{severity: 2, ruleId: null, message: 'Parsing error', line: 13, column: 14},
		],
		suppressedMessages: [],
		errorCount: 2,
		fatalErrorCount: 0,
		warningCount: 1,
		fixableErrorCount: 0,
		fixableWarningCount: 0,
		usedDeprecatedRules: [],
	},
];

it('prints one workflow command for each lint message', () => {
	const write = vi.spyOn(process.stdout, 'write').mockReturnValue(true);

	const output = GHAFormatter(results);
	const printed = write.mock.calls.map(([chunk]) => chunk);
	write.mockRestore();

	expect(output).toBe('');
	expect(printed).toEqual([
		'::group::Lint Annotations\n',
		'::notice file=/repo/src/a.js,line=1,endLine=3,col=2,endColumn=4::Severity zero (rule-off)\n',
		'::warning file=/repo/src/a.js,line=5,endLine=7,col=6,endColumn=8::Severity one (rule-warn)\n',
		'::error file=/repo/src/a.js,line=9,col=10::Severity two (rule-error)\n',
		'::warning::Unknown eslint severity: 3\n',
		'::error file=/repo/src/a.js,line=13,col=14::Parsing error (null)\n',
		'::endgroup::\n',
	]);
});
