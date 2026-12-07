# On-device speech model files (V0-3)

Served only to the test page `stt.html`. Nothing here is fetched from any other server at run time.

| Component | Source | Version | Licence |
|---|---|---|---|
| `lib/stt-lib.mjs` | npm `@huggingface/transformers` (github.com/huggingface/transformers.js), bundled with esbuild, unmodified | 4.3.2 | Apache-2.0 (`licenses/transformers.js-LICENSE.txt`) |
| `ort/` | npm `onnxruntime-web` (github.com/microsoft/onnxruntime), dist files, unmodified | 1.31.0-dev.20260914-8d85527a0 | MIT (`licenses/onnxruntime-LICENSE.txt`) |
| `models/whisper-tiny.en` | huggingface.co/onnx-community/whisper-tiny.en @ 794207fec2761281fe63a23a94b7e9f53a4efbc1, ONNX conversion of openai/whisper-tiny.en | q8 | Apache-2.0 (model card); Whisper code MIT (`licenses/whisper-LICENSE.txt`) |
| `models/whisper-base.en` | huggingface.co/onnx-community/whisper-base.en @ 51eefc0af78b103839eda9e7e4f4186acc6517fe, ONNX conversion of openai/whisper-base.en | q8 | as above |

SHA-256 (model files matched the Hugging Face LFS values when downloaded):

```
c0592d0749413c960569e1c7fb806b060d5d18f3ebad4a95cbf9a77dc6e9be52  models/whisper-tiny.en/onnx/decoder_model_merged_quantized.onnx
e93ec822f16a8fd264e7de972ad17d615ea7334b75a52d54c50c2e18dd503a25  models/whisper-tiny.en/onnx/encoder_model_quantized.onnx
dd4761a3f7add26afda3512abff4706920404c2517e85a9f2ff090b0c0987909  models/whisper-base.en/onnx/decoder_model_merged_quantized.onnx
6e8001198c490bbae018c0044f630c2915efb826bad957006ce36152d0ab2a10  models/whisper-base.en/onnx/encoder_model_quantized.onnx
1c242ddc28c541b18427ab3a5da24a9744ac16f4cea6f2b2210e5732d8bfc47a  lib/stt-lib.mjs
0966b6105cd936744498aa60df7a22cbd47af3374dbc64a9ab561c08a71e3611  ort/ort-wasm-simd-threaded.asyncify.mjs
49871f5a4409519797e127440868a6d1923339d9185907f301a5b2a1d90af082  ort/ort-wasm-simd-threaded.asyncify.wasm
```
