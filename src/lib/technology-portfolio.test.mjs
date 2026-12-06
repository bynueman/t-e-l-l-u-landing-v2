import assert from "node:assert/strict";
import { test } from "node:test";
import { access } from "node:fs/promises";
import { technologyProjects } from "./technology-portfolio.ts";
test("portfolio retains source URLs, local assets and approved live previews", async () => {
  assert.equal(new Set(technologyProjects.map(p => p.id)).size, technologyProjects.length);
  assert.deepEqual(technologyProjects.map(p => new URL(p.url).hostname), ["yukeducation.co.id", "sukarindikjayaper.id", "cafegodigital.store", "intrax.web.id", "uniprime.co.id", "haena.co.id"]);
  for (const project of technologyProjects) {
    assert.equal(new URL(project.url).protocol, "https:");
    await access(`public${project.image}`);
  }
  for (const [id, url, previewUrl] of [
    ["intrax", "https://intrax.web.id/", "https://intrax.web.id/"],
    ["uniprime", "https://uniprime.co.id/", "https://uniprime.co.id/"],
    ["haena", "https://haena.co.id/", "https://haena.co.id/embed"],
  ]) {
    const project = technologyProjects.find(p => p.id === id);
    assert.equal(project.embeddable, true);
    assert.equal(project.previewStatus, "approved");
    assert.equal(project.previewType, "remote-iframe");
    assert.equal(project.previewUrl, previewUrl);
    assert.equal(project.url, url);
  }
});
