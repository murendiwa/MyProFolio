# Build service

A small FastAPI service that streams agent events to the THE UNKNOWN intro. For now it plays a
made-up script (`app/script.py`). No AI is involved and no key is needed.

The site does not depend on it. If the service is missing, slow, full or sends something
unexpected, the intro plays its own script.

## Run it with the site

Needs Python 3.11 or newer. On Windows, in this folder:

```powershell
py -m venv .venv
.venv\Scripts\python -m pip install -r requirements-dev.txt
.venv\Scripts\python -m uvicorn app.main:app --reload
```

On macOS or Linux use `python3 -m venv .venv` and `.venv/bin/python` instead.

Then, in the main project folder, copy `.env.example` to `.env.local` and run `npm run dev`.
While connected, the activity panel says "Simulated build, streamed by the service".

To see an agent fail, add `?scenario=trouble` to the address in `.env.local`.

Run the tests with `.venv\Scripts\python -m pytest`.

## Addresses

| Address | What it does |
| --- | --- |
| `GET /api/runs/demo/events` | The scripted run, as server-sent events |
| `GET /health` | Says whether the service is up |
| `GET /docs` | Interactive description of both |

## Settings

Environment variables, both optional:

| Name | Default | Meaning |
| --- | --- | --- |
| `ALLOWED_ORIGINS` | the local dev addresses and `https://murendiwa.github.io` | Sites that may read the stream, separated by commas |
| `MAX_STREAMS` | `50` | Visitors who can watch at once, per server process |

## Events

`app/events.py` defines every event, and `src/experience/events/parse.ts` checks them again in the
browser. Change both together. An event can only name a piece of the page and give it a short
message. It cannot carry markup, selectors or code.
