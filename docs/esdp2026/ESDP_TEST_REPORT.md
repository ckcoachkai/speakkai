# ESDP 2026 release checks

**Prepublication report · 13 December 2026 · SpeakKai**

The checkpoint for the previous application is Git commit `839c386d3909980a5867bf1071f3e7921a9c10f0`. The application files live under `public/esdp2026/`. This folder contains the editable data, source register, test kit and teaching notes. The following results concern the release build. A separate live check is needed after the Pages workflow finishes.

## Passed

| Area | Evidence |
|---|---|
| Selection and routes | The 2 × 2 dialog and links to All, Hardest, Words and Quotes open the correct sets. Home, history navigation, reload, keyboard and touch controls were exercised. |
| Original content | The serialized earlier material matches the checkpoint. All 785 packet questions, the 36 selected prompts, and both ways to reach the 50 extras were traversed. All 921 displayed cases matched the expected data, with no prompt or coaching mismatches. |
| New content | Two 1,000-card canonical files passed structural, source, bilingual, strategy, review and quota checks. Both have levels 100 / 200 / 300 / 250 / 150. The published format was regenerated and compared, covering 23 data files and 9 older coaching files. |
| Language and help | Every new bilingual prompt and its expanded panel was compared with its data. All 2,000 were displayed. Language switching, source and adaptation labels, hidden meanings and explicit reveal were checked. The 200 theme adaptations carry a separate adaptation badge. |
| Initial load | The home screen does not fetch either new index. A new bank loads its own index and the small strategy library. Word and quote indexes measure 188,660 and 244,184 bytes uncompressed. No definition, pitfall or explanation field is in the indexes. A detail file of up to 100 new topics is requested on explicit expansion. |
| Ordering and filters | The independent browser suite walked every route to its end. A complementary run reversed the order choice. Sequential and shuffled traversal each reached all IDs once per main set. Filters combine several levels and subjects. Empty results, reload, a filtered restart and preservation of unselected progress were tested. |
| Control and persistence | Start, Pause, Resume, Stop, Next, Skip, Reset, settings, picking a question, saved progress, review flags, restart, cancel, bank isolation, prior-state migration and both five-second transitions passed. Switching from a timed round to review and back preserves the main position. |
| Timing and audio | An accelerated browser clock covered the complete cycle and pause boundaries. Native audio checks covered oscillator scheduling, silent gaps, two sets of five tones, mute and resume. Two additional unaccelerated rounds are measured below. |
| Browser interaction | The separate regression suite passed 49 of 49 cases. The complementary traversal passed 4 of 4 and the implementation suite passed 10 groups. Blocked storage, unavailable audio or full screen, stale responses and deliberate loading failures were included. No unexpected JavaScript exceptions or console errors were recorded. |
| Desktop, tablet and phone | 2,574 view checks across 22 sizes from 320 × 568 and 568 × 320 through 1920 × 1080 passed, plus 840 narrow-screen checks. The final matrix included the shared website stylesheet. Desktop and narrow bilingual views were inspected visually. |
| Browser engines | Four routes each in headless Chromium 141.0.7390.37, Firefox 153.0 and WebKit 26.5 passed 12 of 12 checks, including full-screen entry and exit, languages, hints, reset, navigation and reload. |
| Offline copy | Local-file navigation through all four sets, help, progress, reload and restart passed in Chromium with zero external requests. The file includes its data locally. |

### Unaccelerated timing before release

Each duration below is in seconds. Measurement was taken in a muted headless Chromium page, including signal peaks from the app’s own Web Audio output. Timing was measured across real browser frames, without advancing a simulated clock. Each run went to the next prompt, kept the explanations closed and produced exactly ten pulses.

| Set | Preparation | Stand | Speech | Sit | Largest absolute tone offset from its expected second |
|---|---:|---:|---:|---:|---:|
| Hardest | 299.994 | 5.017 | 89.991 | 5.007 | 30 ms |
| Quotes | 299.993 | 4.998 | 90.005 | 5.001 | 15 ms |

The timing checks use 300 milliseconds of tolerance for a full phase and 200 milliseconds for sampled sound onset. A timer in a backgrounded, locked or suspended browser can behave differently.

## Failed checks and corrections

**No release-blocking test remained failed in the staged build.** Development checks exposed a repeated review jump, a missing retry path for older coaching, some crowded narrow screens and a difference between the classroom font and the website’s shared heading styles. With the shared stylesheet injected, the layout check found 13 overflow or control-position findings at five viewport sizes. The fix scopes heading typography and color variables to this route. The affected sizes and then the full matrix passed on rerun. Unavailable reference links are documented separately in the [source registry](ESDP_SOURCE_REGISTRY.md).

## Unperformed or outside the test environment

- No physical iPhone, Android tablet, classroom projector, hardware speaker, in-app WeChat browser or low-connectivity mainland network was available for a separate field test.
- The tests observed the Web Audio signal in a muted renderer. They cannot establish the room volume, a device’s mute switch, or local browser permission policies.
- Headless full screen and simulated touch do not certify physical-device browser chrome or suspension behavior. Stored progress is local to a browser profile. Clearing browser storage can remove it.
- No trial with real pupils, professional translation certification or official national-final evaluation was performed.

## Rebuilding and repeating the checks

From the repository root, Node.js 24 can validate the release without writing. To rebuild after editing a canonical bank, run the second command. The last command also creates an optional self-contained file outside the published site.

```sh
node docs/esdp2026/prepare-release.cjs --check
node docs/esdp2026/prepare-release.cjs
node docs/esdp2026/prepare-release.cjs --offline "ESDP Practice.html"
```

Keep IDs stable when editing. They identify saved selections. The builder checks the question banks and earlier coaching, regenerates the small files and updates the asset versions in the five HTML pages. Edit the main index as the source for those pages. Regenerate the editorial counts and references if topics change. A help field should never be moved into a prompt index.

The independent test kit uses Playwright with Chromium. Run in an environment with the Playwright module and its headless browser installed. The default results folder is the system temporary directory under `speakkai-esdp-qa`. The kit uses the checkpoint from Git or a supplied file. The downloadable archive includes a matching baseline script and a copy of the shared stylesheet under `checkpoint/`.

```sh
node docs/esdp2026/qa/check.cjs --real
node docs/esdp2026/qa/check.cjs --real --only=all-prompts- --reverse
node docs/esdp2026/qa/all-expanded.cjs --real
```

Use `--site=public/esdp2026` to override the local site path, `--theme=checkpoint/editorial-theme.css` to simulate the published theme, `--baseline=checkpoint/esdp2026/practice.js` to override the checkpoint, and `--out=reports` to change the results folder. The optional `--url=https://speakkai.com/esdp2026/` mode reads public resources instead of local files. Deliberate failure cases affect only the isolated browser context. No student account is involved.
