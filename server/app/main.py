"""Streams agent events to the site. It only ever sends: nothing here can change the website."""

import asyncio
from collections.abc import AsyncIterable, AsyncIterator
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.sse import EventSourceResponse, ServerSentEvent

from .script import Scenario, play
from .settings import ALLOWED_ORIGINS, MAX_STREAMS

app = FastAPI(title="THE UNKNOWN build service")
app.add_middleware(CORSMiddleware, allow_origins=ALLOWED_ORIGINS, allow_methods=["GET"], allow_headers=["Last-Event-ID"])

open_streams = 0


async def stream_slot() -> AsyncIterator[None]:
    """Held until the visitor disconnects or the run ends."""
    global open_streams
    if open_streams >= MAX_STREAMS:
        raise HTTPException(503, "Too many builds are being watched. Try again shortly.")
    open_streams += 1
    try:
        yield
    finally:
        open_streams -= 1


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/runs/demo/events", response_class=EventSourceResponse, dependencies=[Depends(stream_slot)])
async def demo_run(
    scenario: Scenario = "complete",
    last_event_id: Annotated[int, Header(ge=-1)] = -1,
) -> AsyncIterable[ServerSentEvent]:
    """The scripted run. A browser that reconnects sends the last id it saw and gets the rest."""
    for number, (wait, event) in enumerate(play(scenario)):
        if number <= last_event_id:
            continue
        await asyncio.sleep(wait)
        yield ServerSentEvent(data=event, id=str(number), retry=1000 if number == 0 else None)
