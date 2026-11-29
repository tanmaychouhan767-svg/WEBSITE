/* global Buffer, process */
import { closeSync, existsSync, lstatSync, openSync, readdirSync, readSync } from "node:fs";
import { resolve } from "node:path";
import { creativeProjects } from "../src/content/portfolio.ts";

const MiB = 1024 * 1024;
const formats = new Map([
  ["webp", ["image", 8 * MiB, (b) => b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP"]],
  ["avif", ["image", 8 * MiB, (b) => b.toString("ascii", 4, 8) === "ftyp" && ["avif", "avis"].includes(b.toString("ascii", 8, 12))]],
  ["mp4", ["video", 80 * MiB, (b) => b.toString("ascii", 4, 8) === "ftyp" && ["isom", "iso2", "mp41", "mp42", "avc1"].includes(b.toString("ascii", 8, 12))]],
  ["webm", ["video", 80 * MiB, (b) => b.readUInt32BE(0) === 0x1a45dfa3 && b.includes("webm")]],
  ["vtt", ["captions", 256 * 1024, (b) => /^(?:\uFEFF)?WEBVTT(?:[\t \r\n]|$)/.test(b.toString("utf8"))]],
]);

export function validatePortfolio(projects, publicRoot) {
  const published = new Set();
  const slugs = new Set();
  const root = resolve(publicRoot, "work");

  function checkAsset(slug, url, kind) {
    const prefix = `/work/${slug}/`;
    const filename = typeof url === "string" && url.startsWith(prefix) ? url.slice(prefix.length) : "";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+$/.test(filename) || filename.length > 100) {
      throw new Error("Portfolio assets must use a local project folder and a safe lowercase filename.");
    }
    const format = formats.get(filename.split(".").at(-1));
    if (!format || format[0] !== kind) throw new Error("Unsupported portfolio asset format.");
    const directory = resolve(root, slug);
    const path = resolve(directory, filename);
    for (const parent of [publicRoot, root, directory]) {
      if (!lstatSync(parent).isDirectory()) throw new Error("Portfolio folders must be real directories.");
    }
    const info = lstatSync(path);
    if (!info.isFile() || info.size === 0 || info.size > format[1]) {
      throw new Error("Portfolio asset is not a regular file or exceeds its size limit.");
    }
    const file = openSync(path, "r");
    try {
      const header = Buffer.alloc(256);
      readSync(file, header, 0, Math.min(info.size, header.length), 0);
      if (!format[2](header)) throw new Error("Portfolio asset header does not match its declared format.");
    } finally {
      closeSync(file);
    }
    published.add(path);
  }

  function checkImage(slug, image) {
    if (!Number.isInteger(image.width) || !Number.isInteger(image.height) ||
        Math.min(image.width, image.height) < 1 || Math.max(image.width, image.height) > 6000 ||
        !image.alt.trim()) throw new Error("Portfolio images require bounded dimensions and descriptive alt text.");
    checkAsset(slug, image.src, "image");
    if (image.preview) {
      if (!Number.isInteger(image.preview.width) || image.preview.width < 1 || image.preview.width >= image.width) {
        throw new Error("Invalid portfolio preview width.");
      }
      checkAsset(slug, image.preview.src, "image");
    }
  }

  for (const project of projects) {
    const { slug, rights, cover, media } = project;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80 || slugs.has(slug)) {
      throw new Error("Portfolio project slugs must be unique and use lowercase words separated by hyphens.");
    }
    if (!rights.approvalReference.trim() || !media.length) throw new Error("Projects require approval and media.");
    slugs.add(slug);
    checkImage(slug, cover);
    for (const item of media) {
      if (item.kind === "video") {
        checkAsset(slug, item.src, "video");
        checkAsset(slug, item.captions, "captions");
        checkImage(slug, item.poster);
        if (!item.transcript.trim()) throw new Error("Portfolio videos require a transcript.");
      } else if (item.kind === "image") {
        checkImage(slug, item.image);
      } else if (item.kind === "carousel" && item.slides.length) {
        for (const slide of item.slides) checkImage(slug, slide);
      } else {
        throw new Error("Unsupported or empty portfolio media.");
      }
    }
  }

  if (!existsSync(root)) return;
  if (!lstatSync(root).isDirectory()) throw new Error("Portfolio root must be a real directory.");
  for (const directory of readdirSync(root, { withFileTypes: true })) {
    if (!directory.isDirectory() || !slugs.has(directory.name)) throw new Error("Unlisted public portfolio entry.");
    for (const file of readdirSync(resolve(root, directory.name))) {
      if (!published.has(resolve(root, directory.name, file))) throw new Error("Unlisted public portfolio file.");
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  validatePortfolio(creativeProjects, resolve("public"));
}
