/* global process */
import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { validatePortfolio } from "./validate-portfolio.mjs";

test("portfolio intake enforces local referenced files and approved formats", () => {
  const root = mkdtempSync(join(tmpdir(), "vajrex-media-"));
  try {
    const directory = join(root, "work", "sample");
    mkdirSync(directory, { recursive: true });
    const cover = { src: "/work/sample/cover.webp", width: 560, height: 280, alt: "Sample work" };
    const project = {
      slug: "sample",
      rights: { approvalReference: "QA fixture" },
      cover,
      media: [{ kind: "image", image: cover }],
    };
    const file = join(directory, "cover.webp");
    copyFileSync("public/insights/useful-content-560.webp", file);
    assert.doesNotThrow(() => validatePortfolio([project], root));
    assert.throws(() => validatePortfolio([project, project], root), /unique/);
    assert.throws(() => validatePortfolio([{ ...project, rights: { approvalReference: "" } }], root), /approval/);
    assert.throws(() => validatePortfolio([{ ...project, cover: { ...cover, src: "https://example.com/cover.webp" } }], root), /local/);
    writeFileSync(join(directory, "draft.txt"), "Unlisted test file");
    assert.throws(() => validatePortfolio([project], root), /Unlisted/);
    rmSync(join(directory, "draft.txt"));
    writeFileSync(file, "This is not an image.");
    assert.throws(() => validatePortfolio([project], root), /header/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("Netlify development cannot opt in to crawler indexing", async () => {
  const { execFileSync } = await import("node:child_process");
  const output = execFileSync(process.execPath, ["--input-type=module", "-e",
    "import { allowIndexing } from './src/lib/site-config.ts'; console.log(allowIndexing);"], {
    env: { NEXT_PUBLIC_SITE_URL: "https://example.com", SITE_INDEXABLE: "true", CONTEXT: "production", NETLIFY_DEV: "true" },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  assert.equal(output.trim(), "false");
});
