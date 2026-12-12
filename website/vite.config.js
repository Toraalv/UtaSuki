import adapter from "@sveltejs/adapter-auto";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';
import fs from "fs";

const file = fileURLToPath(new URL("package.json", import.meta.url));
const json = readFileSync(file, "utf8");
const pkg = JSON.parse(json);

export default defineConfig(() => {
	const PORT = process.env.APP_ENV == "dev" ? 5901 : 8801;

	if (process.env.APP_ENV == "dev") {
		return {
			plugins: [
				sveltekit({
					// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
					// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
					// See https://kit.svelte.dev/docs/adapters for more information about adapters.
					adapter: adapter(),
					version: { name: pkg.version }
				})
			],
			test: { include: ['src/**/*.{test,spec}.{js,ts}'] },
			server: {
				port: PORT,
				https: {
					key: fs.readFileSync("cert/localhost-key.pem"),
					cert: fs.readFileSync("cert/localhost.pem")
				}
			},
			preview: { port: PORT },
			optimizeDeps: {
				exclude: [
					'svelte-codemirror-editor',
					'codemirror',
					'@codemirror/lang-markdown',
					'@codemirror/theme-one-dark',
					'@codemirror/view',
					'@codemirror/state',
					'@codemirror/language',
					'@codemirror/commands',
					'@codemirror/search',
					'@codemirror/autocomplete',
					'@codemirror/lint',
				]
			}
		}
	} else {
		return {
			plugins: [sveltekit()],
			test: {
				include: ['src/**/*.{test,spec}.{js,ts}']
			},
			server: {
				port: PORT,
				https: {
					key:  fs.readFileSync(process.env.HOME + "/.certs/utasuki.com/privkey.pem"),
					cert: fs.readFileSync(process.env.HOME + "/.certs/utasuki.com/cert.pem")
				},

			},
			preview: { port: PORT },
			optimizeDeps: {
				exclude: [
					'svelte-codemirror-editor',
					'codemirror',
					'@codemirror/lang-markdown',
					'@codemirror/theme-one-dark',
					'@codemirror/view',
					'@codemirror/state',
					'@codemirror/language',
					'@codemirror/commands',
					'@codemirror/search',
					'@codemirror/autocomplete',
					'@codemirror/lint',
				]
			}
		}
	}

	return {};
});
