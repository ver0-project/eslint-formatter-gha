import {defineConfig} from 'eslint/config';
import javascript from '@ver0/eslint-config/javascript.js';
import json from '@ver0/eslint-config/json.js';
import markdown from '@ver0/eslint-config/markdown.js';
import node from '@ver0/eslint-config/node.js';
import prettier from '@ver0/eslint-config/prettier.js';
import typescript from '@ver0/eslint-config/typescript.js';

export default defineConfig({ignores: ['dist/**/*']}, javascript, typescript, node, ...json, markdown, prettier, {
	files: ['README.md'],
	language: 'markdown/gfm',
});
