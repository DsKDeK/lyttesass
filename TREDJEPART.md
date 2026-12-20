# Tredjepart i Lytte-Sass

Filer i denne mappe:

- `silero_vad.onnx`: Silero VAD v4 (MIT-licens, © Silero Team), ONNX-udgave fra k2-fsa/sherpa-onnx.
- `nemo80.onnx`: NeMo-lydforbehandling fra onnx-asr (MIT-licens, © 2025 Ilya Stupakov).

Hentes af telefonen, når appen bruges:

- Ekko v1 Tiny (`RyeAI/ekko-v1-tiny` på Hugging Face): dansk tale til tekst. Den bygger på `nvidia/parakeet-rnnt-110m-da-dk` (NVIDIA Open Model License). RyeAI's ændringer er under CC-BY-4.0. CoRal- og FT Speech-vilkårene gælder også, bl.a. ingen talesyntese og ingen biometrisk identifikation.
- YAMNet (`audiomagic/yamnet-onnx` på Hugging Face): lydgenkendelse. Apache 2.0, © Google.
- ONNX Runtime Web 1.29.0 (jsDelivr): MIT-licens, © Microsoft.

Indbygget i `index.html`:

- AFINN-da (Finn Årup Nielsen, DTU): dansk ordliste med stemningsværdier. Apache 2.0.
