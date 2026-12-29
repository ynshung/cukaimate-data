import fs from "fs-extra";
import path from "path";
import { announcements, yearLocales, years } from "../index";
import { compileCatalog } from "@/compiler";

const BUILD_DIR = path.join(__dirname, "../build");

async function build() {
  console.log("Starting build process...");

  const result = compileCatalog({ years, yearLocales, announcements });

  if (!result.ok) {
    console.error(
      `\nCatalog validation failed (${result.errors.length} errors):`
    );
    for (const err of result.errors) {
      console.error(`  - [${err.scope}] ${err.message} (${err.code})`);
    }
    process.exit(1);
  }

  await fs.emptyDir(BUILD_DIR);

  for (const [relativeFile, content] of Object.entries(result.files)) {
    const fullPath = path.join(BUILD_DIR, relativeFile);
    await fs.ensureDir(path.dirname(fullPath));
    await fs.writeFile(fullPath, content, "utf8");

    const sizeKb = (Buffer.byteLength(content, "utf8") / 1024).toFixed(2);
    console.log(`Created ${relativeFile} - Size: ${sizeKb} KB`);
  }

  console.log("Build complete.");
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
