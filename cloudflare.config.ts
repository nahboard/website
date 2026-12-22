import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "nahboard-website",
		compatibilityDate: "2026-12-08",
		entrypoint,
		domains: ["nahboard.com", "www.nahboard.com"],
		assets: {
			runWorkerFirst: true,
			notFoundHandling: "none",
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
