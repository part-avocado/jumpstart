import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "jumpstart",
		compatibilityDate: "2026-12-17",
		entrypoint: "index.js",
		env: {
			target: bindings.text("https://github.com/part-avocado"),
		},
	},
});
