import json
import re
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from pydantic import TypeAdapter, ValidationError

from app import main, script
from app.events import BuildEvent

URL = "/api/runs/demo/events"
SITE = "https://murendiwa.github.io"
COMPONENTS = Path(__file__).parents[2] / "src" / "components"

event_adapter = TypeAdapter(BuildEvent)


@pytest.fixture(autouse=True)
def quick(monkeypatch):
    monkeypatch.setattr(script, "SECONDS_PER_TASK", 0)


@pytest.fixture
def client():
    return TestClient(main.app)


def read(response):
    """The (id, event) pairs in a stream, each checked against the schema."""
    pairs = []
    for block in response.text.split("\n\n"):
        fields = dict(line.split(": ", 1) for line in block.splitlines() if not line.startswith(":"))
        if "data" in fields:
            pairs.append((int(fields["id"]), event_adapter.validate_python(json.loads(fields["data"]))))
    return pairs


def test_run_is_complete_and_in_order(client):
    response = client.get(URL)
    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")

    pairs = read(response)
    events = [event for _, event in pairs]
    assert [number for number, _ in pairs] == list(range(len(pairs)))
    assert events[0].type == "build.started" and events[0].mode == "scripted"
    assert events[-1].type == "build.completed"
    started = [e.task for e in events if e.type == "agent.task_started"]
    completed = [e.task for e in events if e.type == "agent.task_completed"]
    assert started == completed == [step.task for step in script.STEPS]


def test_trouble_has_one_error_and_still_ends(client):
    events = [event for _, event in read(client.get(URL, params={"scenario": "trouble"}))]
    assert [e.task for e in events if e.type == "agent.error"] == [script.FAILS_AT]
    assert events[-1].type == "build.completed"


def test_reconnecting_sends_only_the_rest(client):
    everything = read(client.get(URL))
    rest = read(client.get(URL, headers={"Last-Event-ID": "10"}))
    assert rest == everything[11:]


@pytest.mark.parametrize("request_args", [{"params": {"scenario": "other"}}, {"headers": {"Last-Event-ID": "x"}}])
def test_bad_requests_are_refused(client, request_args):
    assert client.get(URL, **request_args).status_code == 422


def test_only_the_site_may_read_the_stream(client):
    header = "access-control-allow-origin"
    assert client.get(URL, headers={"Origin": SITE}).headers[header] == SITE
    assert header not in client.get(URL, headers={"Origin": "https://example.com"}).headers


def test_visitors_beyond_the_limit_are_turned_away(client, monkeypatch):
    monkeypatch.setattr(main, "MAX_STREAMS", 0)
    assert client.get(URL).status_code == 503


def test_slots_are_given_back(client, monkeypatch):
    monkeypatch.setattr(main, "MAX_STREAMS", 1)
    assert [client.get(URL).status_code for _ in range(3)] == [200, 200, 200]
    assert main.open_streams == 0


@pytest.mark.parametrize(
    "bad",
    [
        {"type": "agent.exploded", "agent": "artisan"},
        {"type": "agent.task_started", "agent": "stranger", "task": "nav", "message": "Hi"},
        {"type": "agent.task_started", "agent": "artisan", "task": "#nav > a", "message": "Hi"},
        {"type": "agent.task_started", "agent": "artisan", "task": "nav", "message": "x" * 35},
        {"type": "agent.progress", "agent": "artisan", "task": "nav", "progress": 2},
        {"type": "build.completed", "html": "<b>hello</b>"},
    ],
)
def test_malformed_events_cannot_be_made(bad):
    with pytest.raises(ValidationError):
        event_adapter.validate_python(bad)


def test_every_task_is_on_the_page():
    source = "\n".join(path.read_text(encoding="utf-8") for path in COMPONENTS.glob("*.jsx"))
    names = set(re.findall(r'data-build="([a-z-]+)"', source))
    titles = {f"{section}-title" for section in re.findall(r'<section id="([a-z]+)"', source)}
    assert {step.task for step in script.STEPS} <= names | titles
