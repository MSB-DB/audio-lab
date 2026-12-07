# Audio Lab

A temporary, isolated test page for iPhone web audio behaviour: microphone capture after playback or backgrounding, playback in Silent Mode, stopping on screen lock, and the lock-screen media player.

- **Synthetic clips only:** generated with the macOS `say` command, reading made-up text.
- **No accounts, credentials, analytics or network calls** beyond loading its own clips.
- **Results stay on the phone** (localStorage) until copied by hand.

Approaches are tested independently: engine (audio element or Web Audio) × audio session type while playing × stop on lock (pause / release / close) × mic options (continuous or single phrase; session before the mic).


## Recorder test (`recorder.html`, V0-1)

MediaRecorder on iOS: supported formats, start latency, silent first recording, last-word flush, file size. Records into memory only: nothing stored, no network calls; results are numbers only and leave the phone only when copied by hand.

## Recognizer test (`recognizer.html`, V0-2)

The browser speech recognizer with an explicit lifecycle, independent of the
product code: one new recognizer per capture, Stop waits 0.7 s and then lets
the recognizer finish (`stop()`, not `abort()`), a 300 ms settle before the
next start, Start stops any voice that is playing, and a new recognizer is
started (and the gap timed) if one ends by itself mid-capture. Counts deaf
starts and missing last words over repeated starts; a pause test prompts with
3, 10 and 30 s silences. Recognition is done by iOS, as with keyboard
dictation. The page stores nothing and sends nothing; its only request is the
synthetic voice clip from this site. Results contain counts and timings,
never the words heard.

## On-device speech model test (`stt.html`, V0-3)

Can an open speech model run on the iPhone? Loads Whisper tiny.en or base.en
(q8 ONNX) with Transformers.js on the CPU (WebAssembly) or GPU (WebGPU), then
times transcription of two synthetic clips with known scripts
(`clips/stt-short.m4a`, 8 s; `clips/stt-long.m4a`, 44 s; made with the macOS
`say` command) and reports the word error rate. It can also transcribe a
recording of your own voice on the phone; that recording and its text stay in
page memory and are never included in the copied results. A 10-minute run
repeats the short clip for a battery check. All library, runtime and model
files are served from `stt/` on this site (sources, versions, licences and
checksums in `stt/README.md`); the page contacts no other server and stores
nothing, so the model downloads again each time it is loaded.

## eval.html: real-speech accuracy screen (V1-lean)

Read 44 short scripted sentences (fictional names, places and numbers) plus a few extra items. Whisper tiny.en and base.en both transcribe the same recording on the phone (CPU), one after the other, and every name, date, time, address and number is scored as ok, ambiguous, near (names) or wrong (`eval/score.mjs`, prompts in `eval/prompts.json`). Each recording stays in page memory only until both models have transcribed and scored it, then it is discarded. Nothing is stored and nothing is sent. Copied results hold the scores and the transcripts of the scripted sentences; for set D (your own words), scores only. This is an initial accuracy screen, not launch validation.
