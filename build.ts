import { build } from "esbuild";
import { cp, mkdir, rm } from "node:fs/promises";

try {
	await rm("./server-dist", { recursive: true });
	await mkdir("./server-dist");
} catch (error) {}

await build({
	entryPoints: ["./server/index.ts"],
	bundle: true,
	format: "esm",
	platform: "node",
	target: "node22",
	outfile: "./server-dist/server.mjs",
	// packages: 'external',
	inject: ["./shim.ts"],
});

await cp("./dist", "./server-dist/serve", { recursive: true });
