const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

require("ts-node/register/transpile-only");
const { handleSongClick } = require("../../src/handlers/handleSongClick");

const slug = "fakebook-006-aleni-zvezdi";
const directory = path.resolve(__dirname, "../../public/midi/Bulgarian_Fakebook");
const currentMidi = readFileSync(path.join(directory, `${slug}.mid`));
const wrongMidi = readFileSync(path.join(directory, "fakebook-007-bavno-horo.mid"));
const hash = createHash("sha256").update(currentMidi).digest();
const expectedIntegrity = `sha256-${hash.toString("base64")}`;
const expectedPath = `/midi/Bulgarian_Fakebook/${slug}.mid?v=${hash.toString("hex")}`;

function prepareLoad(t, responses) {
  const nativeFetch = globalThis.fetch;
  const urls = [];
  const loaded = [];
  t.mock.method(globalThis, "fetch", (url, options) => {
    const bytes = responses[urls.length];
    assert(bytes, "unexpected MIDI request");
    urls.push(url);
    assert.equal(options.cache, "no-store");
    assert.equal(options.integrity, expectedIntegrity);
    // Exercise the Fetch engine's integrity check against actual MIDI bytes.
    return nativeFetch(`data:audio/midi;base64,${bytes.toString("base64")}`, options);
  });
  const playback = handleSongClick(
    {
      state: { analyses: {} },
      setState(_state, callback) { callback(); },
      loadMidi(blob, callback) { loaded.push(blob); callback(); },
    },
    slug,
    true,
  );
  return { playback, urls, loaded };
}

test("Fakebook loads verified MIDI from its versioned address without storing it", async (t) => {
  const { playback, urls, loaded } = prepareLoad(t, [currentMidi]);
  await playback;
  assert.deepEqual(urls, [`${process.env.PUBLIC_URL}${expectedPath}`]);
  assert.equal(loaded.length, 1);
  assert.deepEqual(Buffer.from(await loaded[0].arrayBuffer()), currentMidi);
});

test("Fakebook retries once with a different address when the response hash differs", async (t) => {
  const { playback, urls, loaded } = prepareLoad(t, [wrongMidi, currentMidi]);
  await playback;
  assert.equal(urls.length, 2);
  assert(urls[1].startsWith(`${urls[0]}&retry=`));
  assert.equal(loaded.length, 1);
  assert.deepEqual(Buffer.from(await loaded[0].arrayBuffer()), currentMidi);
});

test("Fakebook never passes mismatched MIDI to the player", async (t) => {
  const { playback, urls, loaded } = prepareLoad(t, [wrongMidi, wrongMidi]);
  await assert.rejects(playback, TypeError);
  assert.equal(urls.length, 2);
  assert.equal(loaded.length, 0);
});
