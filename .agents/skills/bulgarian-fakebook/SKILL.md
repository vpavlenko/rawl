---
name: bulgarian-fakebook
description: Audit and arrange an individual Rawl Bulgarian Fakebook MIDI for accordion, using the printed ornaments and harmony, Horo corpus phrasing, and recording-backed tempo. Use for accompaniment, ornament playback, or tempo changes to Fakebook tunes.
---

# Bulgarian Fakebook accordion arrangements

## Read the sources

- Use `src/components/rawl/horo/fakebook.json` to locate the printed page and MIDI slug. Render the page from `public/scores/Fakebook_Bulgarian_Music.pdf` and inspect the score. Text extraction can miss accidentals, stacked chords, repeat instructions, and ornament signs. Map printed bars to the unfolded play order before changing notes.
- Identify the score's grace notes, mordents, trills, and longer turns individually. Keep already-realized figures. A short, plain zigzag in the Bulgarian notation discussed by Kirilov (2015, pp. 46–47) is an upper mordent. Start on the principal, touch the upper neighbor briefly, and return within the written note. Check neighboring pitches and parallel passages for the auxiliary. For a longer trill, look for consistent attacks in a recording or a comparable accordion MIDI. [Accordion examples](https://goldov.com/butterw/tutorial/tutorial/lesson2.html)
- Search `src/components/rawl/horo/corpus.json` and the local Horo MIDI backups in `src/midis/` for comparable region, meter, instrument, and ornament patterns. Verify that a same-title performance shares the melody. Measure several consecutive bars or subgroups. If you have only an analogue, identify it as such and report whether the tempo is editorial. State the note unit with the BPM, particularly in 7/16.
- Compare the printed harmony against any MIDI `Chord:` cues before using them. In the reviewed Aleni Zvezdi, the old MIDI read F♯7 as F. Treat inferred chord progressions as a separate editorial choice when the print gives no harmony, and preserve locally printed pedals or harmony changes.

## Arrange the MIDI

- Keep the catalog slug, the score's repeat form, the printed voices, and embedded Rawl analysis. Use GM Accordion (zero-based program 21) on the printed voices and the left-hand part. Put the bass and chord buttons together on a separate MIDI track and channel named `Chords`, so it can be muted independently in Rawl.
- Use the actual grouping and source harmony changes to place bass and chord buttons. Vary the number of pulses by phrase and let the melody lead. Use a consistent Stradella voicing range for the chord buttons and a lower bass range. A standard dominant-seventh button can use root, third and seventh. An E bass with the G-major button gives Em7. [Stradella registers](https://www.accordions.com/index/art/stradella.shtml) · [Bulgarian accordion accompaniment](https://goldov.com/butterw/tutorial/tutorial/bass.html) · Kirilov (2015), pp. 86–88.
- Aleni Zvezdi (p. 6) is the reviewed example. In 7/8 grouped 3+2+2, try root bass on the long group, fifth bass on the first short group, then a short chord on the last group where the harmony holds. Vary the pattern around internal chord changes and sustain selected cadences. The model comes from Merima Ključo's solo recording. The MIDI's quarter = 122 comes from Dimitar Yanev's performance, which has a different form. Choose a tempo and pulse for each subsequent tune. [Ključo, Schott](https://www.schott-music.com/en/eastern-european-folk-tunes-noc712971.html) · [Yanev, 1983](https://www.youtube.com/watch?v=svhNP6KDN48)
- When setting tempo, keep the structural barlines at the same MIDI ticks. Recalculate `RAWL_DISPLAY.measures` in seconds from the complete tempo map, including changes within bars. Retain all other structural metadata unless the score audit establishes a correction. Update `noteAttacks` and `sha256` for the edited files in the catalog.

## Verify the result

- Reparse the MIDI and confirm note releases, ornament pitches on every repeat, harmony changes, active accordion channels, barline times, and consistent catalog hashes. Compare the printed voice notes before and after the edit to spot accidental changes.
- Load the score via `/f/<slug>` and check playback and the independent Chords voice. For audio previews, use Rawl's FluidSynth WASM and its GM SoundFont (`public/masquerade55v006.sf2`). The loader and playback harness in `scripts/rawl/check-midi-ports.cjs` can also exercise the production MIDI parser and synth without a browser.
- Follow Rawl's `AGENTS.md` for checks and release. Track the tuned MIDI and its catalog update. Keep generated audio and working extracts outside Git. After publication, verify the deployed MIDI SHA-256 against the committed catalog.
