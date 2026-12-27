// The projects list drives the sitemap and the /projects/[slug] pages, so a
// duplicate slug or a missing image would break a page silently. Run with:
// node --test tests/projects.test.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { projects } from "../app/(site)/data/projects.js";

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

test("project slugs are unique and url-safe", () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
});

test("every project has the fields its page renders", () => {
  for (const project of projects) {
    for (const field of ["title", "category", "overview"]) {
      assert.ok(project[field]?.trim(), `${project.slug} is missing ${field}`);
    }
    assert.ok(project.keywords.length > 0, `${project.slug} has no keywords`);
    assert.ok(Number.isInteger(project.year), `${project.slug} has no year`);
    assert.match(project.link, /^https:\/\//, `${project.slug} link is not https`);
  }
});

test("every project image exists in public/", () => {
  for (const project of projects) {
    const images = [
      project.coverImage,
      ...project.galleryImages.flatMap((image) => [image.desktop, image.mobile]),
    ];
    for (const image of images) {
      assert.ok(existsSync(join(publicDir, image)), `${project.slug}: ${image} not found`);
    }
  }
});
