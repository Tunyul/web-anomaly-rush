#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VENV_DIR="${ROOT_DIR}/.venv-imagegen"
PYTHON_BIN="${VENV_DIR}/bin/python"

if [[ ! -x "${PYTHON_BIN}" ]]; then
  echo "Missing ${PYTHON_BIN}"
  echo "Install the local image stack first. See docs/local-imagegen-workflow.md"
  exit 1
fi

if [[ "${1:-}" == "--doctor" ]]; then
  "${PYTHON_BIN}" - <<'PY'
import torch
print(
    {
        "torch": torch.__version__,
        "cuda_available": torch.cuda.is_available(),
        "device_count": torch.cuda.device_count(),
        "device_name": torch.cuda.get_device_name(0) if torch.cuda.is_available() else None,
    }
)
PY
  exit 0
fi

exec "${PYTHON_BIN}" "${ROOT_DIR}/scripts/imagegen_local.py" "$@"
