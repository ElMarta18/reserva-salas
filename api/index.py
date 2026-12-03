"""Entrypoint de Flask para las funciones serverless de Vercel."""
from pathlib import Path
import sys

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "backend"))

from reservas import create_app  # noqa: E402

app = create_app()
