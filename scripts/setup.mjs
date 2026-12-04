import { readFile, writeFile } from "node:fs/promises";

const [slug, ...extra] = process.argv.slice(2);
if (extra.length || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) {
    console.error("Usage: bun run setup <package-name> (lowercase letters, digits, and hyphens)");
    process.exit(1);
}

if (!Bun.which("rokit")) {
    console.error("Install Rokit and add it to PATH, then run setup again.");
    process.exit(1);
}

const manifest = JSON.parse(await readFile("package.json", "utf8"));
const currentName = manifest.name;
const currentSlug = currentName.slice("@rbxts/".length);
const packageName = `@rbxts/${slug}`;

if (currentName !== packageName) {
    for (const path of ["package.json", "place/package.json", "place/default.project.json", "default.project.json", "place/src/client/index.client.ts"]) {
        const contents = await readFile(path, "utf8");
        const updated = contents
            .replaceAll(currentName, packageName)
            .replaceAll(`"${currentSlug}"`, `"${slug}"`)
            .replaceAll(`"${currentSlug} Test Place"`, `"${slug} Test Place"`)
            .replaceAll(`"${currentSlug}-test-place"`, `"${slug}-test-place"`);
        await writeFile(path, updated);
    }
}

for (const command of [
    ["rokit", "install"],
    ["bun", "install"],
    ["bun", "link"],
    ["bun", "install", "--cwd", "place"],
]) {
    const child = Bun.spawn(command, { stdin: "inherit", stdout: "inherit", stderr: "inherit" });
    const code = await child.exited;
    if (code !== 0) process.exit(code);
}
