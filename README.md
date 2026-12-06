# Audio Lab

A temporary, isolated test page for iPhone web audio behaviour: microphone capture after playback or backgrounding, playback in Silent Mode, stopping on screen lock, and the lock-screen media player.

- **Synthetic clips only:** generated with the macOS `say` command, reading made-up text.
- **No accounts, credentials, analytics or network calls** beyond loading its own clips.
- **Results stay on the phone** (localStorage) until copied by hand.

Approaches are tested independently: engine (audio element or Web Audio) × audio session type while playing × stop on lock (pause / release / close) × mic options (continuous or single phrase; session before the mic).


## Recorder test (`recorder.html`, V0-1)

MediaRecorder on iOS: supported formats, start latency, silent first recording, last-word flush, file size. Records into memory only: nothing stored, no network calls; results are numbers only and leave the phone only when copied by hand.
