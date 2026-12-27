import node from '@ver0/oxlint-config/node.js';
import javascript from '@ver0/oxlint-config/javascript.js';
import typescript from '@ver0/oxlint-config/typescript.js';
import {defineConfig} from 'vite-plus';

export default defineConfig({
	pack: {
		entry: 'src/index.ts',
		fixedExtension: false,
		dts: {generator: 'oxc'},
		deps: {neverBundle: ['eslint']},
	},
	lint: {
		options: {typeCheck: true},
		extends: [javascript, typescript, node],
	},
	fmt: {
		useTabs: true,
		tabWidth: 2,
		printWidth: 120,
		endOfLine: 'lf',
		trailingComma: 'all',
		semi: true,
		singleQuote: true,
		bracketSameLine: true,
		bracketSpacing: false,
		arrowParens: 'always',
		proseWrap: 'always',
	},
});
