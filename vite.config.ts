import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { checkPage } from './tools/check_page';

// Generated inputs: the catalog, embedded monitors, the speaker worklet and
// the standalone emulator bundle.
execSync('bun tools/build_catalog.ts', { stdio: 'inherit' });
execSync('bun tools/build_embedded_monitors.ts', { stdio: 'inherit' });
execSync('bun tools/build_speaker_worklet.ts', { stdio: 'inherit' });
execSync('bun build src/lib/component/radio86-emulator.ts --outfile static/radio86-emulator.js --minify', { stdio: 'inherit' });

// Dev server: rewrite directory-style URLs under static/ subdirs (e.g. /asm/)
// to their index.html. Production (static adapter) lets the serving webserver
// handle this natively, but Vite/SvelteKit dev doesn't.
const staticIndexFallback = {
	name: 'static-index-fallback',
	configureServer(server: { middlewares: { use: (fn: any) => void } }) {
		server.middlewares.use((req: any, _res: any, next: any) => {
			if (req.url === '/asm' || req.url === '/asm/') req.url = '/asm/index.html';
			if (req.url === '/cc' || req.url === '/cc/') req.url = '/cc/index.html';
			if (req.url === '/c8080' || req.url === '/c8080/') req.url = '/c8080/index.html';
			if (req.url === '/plm80' || req.url === '/plm80/') req.url = '/plm80/index.html';
			if (req.url === '/tape' || req.url === '/tape/') req.url = '/tape/index.html';
			if (req.url === '/web' || req.url === '/web/') req.url = '/web/index.html';
			if (req.url === '/i8080asm' || req.url === '/i8080asm/') req.url = '/i8080asm/index.html';
			next();
		});
	},
};

// The ROMs of the Mikrosha for `?machine=mikrosha`, which aren't in the repository
// or in the build: `just mikrosha-rom` downloads them.
const mikroshaRoms = {
	name: 'mikrosha-roms',
	configureServer(server: { middlewares: { use: (fn: any) => void } }) {
		server.middlewares.use((req: any, res: any, next: any) => {
			const name = /\/files\/mikrosha\/(monitor\.rom|font\.rom)$/.exec(req.url ?? '')?.[1];
			const path = name && `tools/mikrosha/rom/${name}`;
			if (!path || !existsSync(path)) return next();
			res.setHeader('Content-Type', 'application/octet-stream');
			res.end(readFileSync(path));
		});
	},
};

// asm8080 imports Node APIs for its CLI. The browser only uses its assembler.
const asm8080CliImports: Record<string, string[]> = {
	'node:fs': ['readFileSync', 'writeFileSync', 'mkdirSync'],
	'node:path': ['join', 'dirname', 'basename', 'resolve', 'isAbsolute'],
};
const asm8080CliStub = '\0asm8080-cli:';
const asm8080BrowserBuild: Plugin = {
	name: 'asm8080-browser-build',
	apply: 'build',
	enforce: 'pre',
	resolveId(id, importer, options) {
		if (!options.ssr && importer?.endsWith('/asm8080/dist/asm8.js') && Object.hasOwn(asm8080CliImports, id)) {
			return asm8080CliStub + id;
		}
	},
	load(id) {
		if (id.startsWith(asm8080CliStub)) {
			const names = asm8080CliImports[id.slice(asm8080CliStub.length)];
			return names.map(name => `export function ${name}() { throw new Error("asm8080 CLI requires Node.js"); }`).join('\n');
		}
	},
};

export default defineConfig({
	plugins: [
		staticIndexFallback,
		mikroshaRoms,
		checkPage,
		asm8080BrowserBuild,
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter({ strict: false }),
			prerender: {
				entries: ['*', '/', '/catalog'],
				handleHttpError: 'warn',
			},
			paths: { base: (process.env.BASE_PATH || '') as '' | `/${string}` },
			output: { bundleStrategy: 'inline' },
			version: {
				name: execSync('git rev-parse --short HEAD').toString().trim(),
			},
		}),
	]
});
