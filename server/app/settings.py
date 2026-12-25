"""Settings come from environment variables, never from the code."""

import os

DEFAULT_ORIGINS = "http://localhost:5173,http://localhost:4173,https://murendiwa.github.io"

# The only sites whose pages may read the stream.
ALLOWED_ORIGINS = [o.strip().rstrip("/") for o in os.getenv("ALLOWED_ORIGINS", DEFAULT_ORIGINS).split(",") if o.strip()]

# Visitors beyond this many at once get the site's own build instead.
MAX_STREAMS = int(os.getenv("MAX_STREAMS", "50"))
