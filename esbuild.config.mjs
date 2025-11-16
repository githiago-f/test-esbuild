import * as esbuild from "esbuild";

await esbuild.build({
  entryPoints: ["./index.ts"],
  bundle: true,
  platform: "node",
  target: "node24",
  minify: true,
  outfile: "out.js",
  treeShaking: true,
  define: { "process.env.NODE_ENV": `"${process.env.NODE_ENV}"` },
});
