import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const modelsSrc = readFileSync(join(root, "js/models.js"), "utf8");
const modelsCtx = vm.createContext({});
vm.runInContext(modelsSrc, modelsCtx);
const { LOVIX_MODELS } = modelsCtx;

const NEW_IDS = ["celyboo", "watercherrypie", "nany136", "hannahnodubs", "tesflawless"];
const STREAMATE_AFFILIATE = {
  lada: "https://streamate.com/landing/click/?AFNO=2-176420.201",
  moo: "https://streamate.com/landing/click/?AFNO=2-176420.202",
  celyboo: "https://streamate.com/landing/click/?AFNO=2-176420.203",
  watercherrypie: "https://streamate.com/landing/click/?AFNO=2-176420.204",
  nany136: "https://streamate.com/landing/click/?AFNO=2-176420.205",
  hannahnodubs: "https://streamate.com/landing/click/?AFNO=2-176420.206",
  tesflawless: "https://streamate.com/landing/click/?AFNO=2-176420.207",
};
const STREAMATE_AFFILIATE_SIGNUP = {
  lada: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.201",
  moo: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.202",
  celyboo: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.203",
  watercherrypie: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.204",
  nany136: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.205",
  hannahnodubs: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.206",
  tesflawless: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.207",
};
const STORE = "/cursor/stores/bot/lovix-models-v2";
const LOOP_IDS = ["celyboo", "watercherrypie", "nany136"];

function jpegSize(path) {
  const b = readFileSync(path);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) {
      i++;
      continue;
    }
    const m = b[i + 1];
    if (m === 0xc0 || m === 0xc2) {
      return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
    }
    const len = b.readUInt16BE(i + 2);
    i += 2 + len;
  }
  throw new Error(`no SOF in ${path}`);
}

function sha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

for (const [id, affiliateUrl] of Object.entries(STREAMATE_AFFILIATE)) {
  const model = LOVIX_MODELS.find((m) => m.id === id);
  assert.ok(model, `model ${id} in models.js`);
  assert.equal(model.affiliate, affiliateUrl, `affiliate ${id}`);
  assert.equal(
    model.affiliateSignup,
    STREAMATE_AFFILIATE_SIGNUP[id],
    `affiliateSignup ${id}`
  );
}

for (const id of NEW_IDS) {
  const model = LOVIX_MODELS.find((m) => m.id === id);
  assert.ok(model, `model ${id} in models.js`);

  for (const shot of model.slides) {
    const p = join(root, shot.src);
    assert.ok(existsSync(p), `slide exists ${shot.src}`);
    const dim = jpegSize(p);
    assert.equal(shot.w, dim.w, `slide w ${shot.src}`);
    assert.equal(shot.h, dim.h, `slide h ${shot.src}`);
  }
  for (const shot of model.strip || []) {
    const p = join(root, shot.src);
    assert.ok(existsSync(p), `strip exists ${shot.src}`);
    const dim = jpegSize(p);
    assert.equal(shot.w, dim.w, `strip w ${shot.src}`);
    assert.equal(shot.h, dim.h, `strip h ${shot.src}`);
  }

  const locked = model.slides.filter((s) => s.locked);
  assert.equal(locked.length, 1, `one locked slide ${id}`);
  assert.match(locked[0].src, /06\.jpg$/, `06 locked ${id}`);

  for (const page of [`${id}/index.html`, `${id}/watch/index.html`]) {
    const html = readFileSync(join(root, page), "utf8");
    assert.match(html, /<script type="module" src="\/js\/escape\.js"><\/script>/, `escape ${page}`);
  }

  for (const n of ["01", "02", "03", "04", "05", "06", "avatar"]) {
    const dest = join(root, id, "media", `${n}.jpg`);
    const src = join(STORE, id, `${n}.jpg`);
    assert.equal(sha256(dest), sha256(src), `sha256 ${id}/${n}.jpg`);
  }

  if (LOOP_IDS.includes(id)) {
    for (const name of ["loop.mp4", "loop.webp"]) {
      assert.equal(
        sha256(join(root, id, "media", name)),
        sha256(join(STORE, id, name)),
        `sha256 ${id}/${name}`
      );
    }
    assert.ok(model.heroLoop, `heroLoop ${id}`);
    assert.equal(model.heroLoop.w, 480, `heroLoop w ${id}`);
    assert.equal(model.heroLoop.h, 704, `heroLoop h ${id}`);
  }
}

console.log("verify-models.mjs: all assertions passed");