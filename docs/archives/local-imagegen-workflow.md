# Local Image Generation Workflow

## Stack

- Python virtual environment: `.venv-imagegen`
- GPU runtime: `PyTorch` with CUDA wheels
- Inference library: `Diffusers`
- Base model: `stable-diffusion-v1-5/stable-diffusion-v1-5`
- Generator wrapper: `scripts/imagegen_local.py`

## Why this stack

- It is free and local.
- It fits the current machine better than heavier SDXL or Flux workflows.
- The current GPU is an RTX 3050 Ti Laptop GPU with 4 GB VRAM, so the wrapper uses
  attention slicing, VAE slicing, and CPU offload by default.

## Step-by-step install

### 1. OS packages

```bash
sudo apt-get update
sudo apt-get install -y python3-pip python3.12-venv
```

### 2. Create the image-generation environment

```bash
python3 -m venv .venv-imagegen
. .venv-imagegen/bin/activate
python -m pip install --upgrade pip setuptools wheel
```

### 3. Install PyTorch with CUDA

```bash
python -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128
```

### 4. Install inference packages

```bash
python -m pip install diffusers accelerate transformers safetensors sentencepiece huggingface_hub
```

### 5. Verify GPU access

```bash
. .venv-imagegen/bin/activate
python - <<'PY'
import torch
print(torch.__version__)
print(torch.cuda.is_available())
print(torch.cuda.get_device_name(0) if torch.cuda.is_available() else "cpu-only")
PY
```

## Generate images

### Fast path

```bash
npm run imagegen -- "a massive rupture opening above a neon city"
```

### Doctor

```bash
npm run imagegen:doctor
```

### Basic

```bash
. .venv-imagegen/bin/activate
python scripts/imagegen_local.py "a massive rupture opening above a neon city"
```

### Character concept

```bash
. .venv-imagegen/bin/activate
python scripts/imagegen_local.py \
  --preset anomaly-character \
  "female anomaly runner, reactive armor, energy blade, forward charge"
```

### Environment concept

```bash
. .venv-imagegen/bin/activate
python scripts/imagegen_local.py \
  --preset anomaly-environment \
  "collapsed research sector with portal lightning and floating debris"
```

### Force custom output settings

```bash
. .venv-imagegen/bin/activate
python scripts/imagegen_local.py \
  --preset anomaly-portal \
  --width 768 \
  --height 512 \
  --steps 18 \
  --guidance 6.5 \
  --seed 42 \
  --filename anomaly-rush-hero-01 \
  "official homepage hero scene, portal storm, distant squad silhouettes"
```

## Output

- Images: `output/imagegen/*.png`
- Metadata: `output/imagegen/*.json`

## Presets

- `anomaly-portal`
- `anomaly-character`
- `anomaly-environment`

## Notes

- First run downloads the model weights from Hugging Face and takes the longest.
- On this GPU, keep default resolution near `512x768` or `768x512`.
- If VRAM pressure spikes, keep CPU offload on and avoid very high step counts.
