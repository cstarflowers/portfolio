// Bundles every code sample listed in assets/projects.js into assets/samples.js
// so project pages work from file:// as well as GitHub Pages (no fetch needed).
// Re-run after editing any sample: node tools/build-samples.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets", "projects.js"), "utf8").replace(/^const /gm, "var "), ctx);

const samples = {};
for (const p of ctx.window.PROJECTS) {
  for (const s of p.samples || []) {
    const file = path.join(root, p.slug, s.file);
    if (fs.existsSync(file)) samples[`${p.slug}/${s.file}`] = fs.readFileSync(file, "utf8");
    else console.warn("Missing sample:", file);
  }
}
fs.writeFileSync(path.join(root, "assets", "samples.js"), "window.SAMPLES = " + JSON.stringify(samples) + ";\n");
console.log("Bundled", Object.keys(samples).length, "samples");
