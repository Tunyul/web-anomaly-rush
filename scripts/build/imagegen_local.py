#!/usr/bin/env python3
import argparse
import json
import re
import time
from pathlib import Path

import torch
from diffusers import DPMSolverMultistepScheduler, StableDiffusionPipeline

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT / "output" / "imagegen"
DEFAULT_MODEL = "stable-diffusion-v1-5/stable-diffusion-v1-5"
NEGATIVE_BASE = (
    "low quality, blurry, distorted anatomy, extra limbs, duplicate subject, "
    "cropped, watermark, logo, text, signature, frame, oversaturated, noisy"
)
PRESETS = {
    "anomaly-portal": {
        "prefix": (
            "official game concept art for Anomaly Rush, sci-fi anomaly portal, "
            "high-energy battlefield atmosphere, luminous rupture, bold focal subject, "
            "cinematic composition, premium mobile game splash art"
        ),
        "negative": "photoreal human face close-up, mundane background",
        "width": 768,
        "height": 512,
        "steps": 22,
        "guidance": 7.5,
    },
    "anomaly-character": {
        "prefix": (
            "stylized mobile game key art for Anomaly Rush, elite anomaly runner, "
            "futuristic combat suit, glowing core emblem, dramatic pose, polished concept art"
        ),
        "negative": "flat pose, casual clothing, realistic photo",
        "width": 512,
        "height": 768,
        "steps": 24,
        "guidance": 8.0,
    },
    "anomaly-environment": {
        "prefix": (
            "environment concept art for Anomaly Rush, fractured sci-fi landscape, "
            "portal energy tearing through terrain, bold silhouettes, vivid depth, "
            "premium game loading screen"
        ),
        "negative": "empty scene, flat horizon, low contrast",
        "width": 768,
        "height": 512,
        "steps": 24,
        "guidance": 7.0,
    },
}


def slugify(value: str) -> str:
    normalized = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return normalized[:80] or "image"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Local low-VRAM image generation wrapper for Anomaly Rush assets."
    )
    parser.add_argument("prompt", help="Main image prompt.")
    parser.add_argument(
        "--preset",
        choices=sorted(PRESETS.keys()),
        default="anomaly-portal",
        help="Prompt preset tuned for Anomaly Rush concept generation.",
    )
    parser.add_argument(
        "--model",
        default=DEFAULT_MODEL,
        help="Diffusers model id on Hugging Face.",
    )
    parser.add_argument(
        "--negative-prompt",
        default="",
        help="Extra negative prompt terms.",
    )
    parser.add_argument("--width", type=int, default=None)
    parser.add_argument("--height", type=int, default=None)
    parser.add_argument("--steps", type=int, default=None)
    parser.add_argument("--guidance", type=float, default=None)
    parser.add_argument("--seed", type=int, default=None)
    parser.add_argument(
        "--cpu-offload",
        action="store_true",
        help="Force model CPU offload even if more VRAM is available.",
    )
    parser.add_argument(
        "--filename",
        default="",
        help="Optional output filename without extension.",
    )
    return parser.parse_args()


def build_prompt(args: argparse.Namespace) -> tuple[str, str, dict]:
    preset = PRESETS[args.preset]
    prompt = f"{preset['prefix']}, {args.prompt.strip()}"
    negative = ", ".join(
        part
        for part in [NEGATIVE_BASE, preset["negative"], args.negative_prompt.strip()]
        if part
    )
    config = {
        "width": args.width or preset["width"],
        "height": args.height or preset["height"],
        "steps": args.steps or preset["steps"],
        "guidance": args.guidance or preset["guidance"],
    }
    return prompt, negative, config


def load_pipeline(model_id: str, force_cpu_offload: bool) -> tuple[StableDiffusionPipeline, str]:
    use_cuda = torch.cuda.is_available()
    dtype = torch.float16 if use_cuda else torch.float32

    pipe = StableDiffusionPipeline.from_pretrained(
        model_id,
        torch_dtype=dtype,
        use_safetensors=True,
    )
    pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config)
    pipe.set_progress_bar_config(disable=False)
    pipe.enable_attention_slicing("max")
    if hasattr(pipe, "vae") and hasattr(pipe.vae, "enable_slicing"):
        pipe.vae.enable_slicing()

    if use_cuda:
        total_vram_gb = torch.cuda.get_device_properties(0).total_memory / (1024**3)
        if force_cpu_offload or total_vram_gb <= 6:
            pipe.enable_model_cpu_offload()
            device_mode = "cuda+cpu-offload"
        else:
            pipe.to("cuda")
            device_mode = "cuda"
    else:
        device_mode = "cpu"

    return pipe, device_mode


def main() -> None:
    args = parse_args()
    prompt, negative_prompt, config = build_prompt(args)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    seed = args.seed if args.seed is not None else int(time.time())
    filename = args.filename.strip() or f"{slugify(args.preset + '-' + args.prompt)}-{seed}"
    image_path = OUTPUT_DIR / f"{filename}.png"
    metadata_path = OUTPUT_DIR / f"{filename}.json"

    pipe, device_mode = load_pipeline(args.model, args.cpu_offload)
    generator_device = "cuda" if torch.cuda.is_available() else "cpu"
    generator = torch.Generator(device=generator_device).manual_seed(seed)

    with torch.inference_mode():
        result = pipe(
            prompt=prompt,
            negative_prompt=negative_prompt,
            width=config["width"],
            height=config["height"],
            num_inference_steps=config["steps"],
            guidance_scale=config["guidance"],
            generator=generator,
        )
    image = result.images[0]
    image.save(image_path)

    metadata = {
        "model": args.model,
        "preset": args.preset,
        "prompt": prompt,
        "negative_prompt": negative_prompt,
        "seed": seed,
        "device_mode": device_mode,
        "width": config["width"],
        "height": config["height"],
        "steps": config["steps"],
        "guidance_scale": config["guidance"],
        "output": str(image_path.relative_to(ROOT)),
    }
    metadata_path.write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    print(json.dumps(metadata, indent=2))


if __name__ == "__main__":
    main()
