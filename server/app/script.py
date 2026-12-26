"""A made-up run, for testing the connection. No AI is involved."""

from collections.abc import Iterator
from typing import Literal, NamedTuple

from .events import (
    AgentError,
    AgentId,
    AgentStarted,
    BuildCompleted,
    BuildEvent,
    BuildStarted,
    TaskCompleted,
    TaskProgress,
    TaskStarted,
)

Scenario = Literal["complete", "trouble"]

# Quick enough to stay ahead of a visitor who scrolls straight down.
SECONDS_PER_TASK = 0.35


class Step(NamedTuple):
    agent: AgentId
    task: str
    message: str


# In page order. The task is the data-build name of the element being built.
STEPS = (
    Step("architect", "nav", "Marking the lanes…"),
    Step("architect", "hero-panel", "Raising the main sign…"),
    Step("storyteller", "hero-title", "Lettering the welcome…"),
    Step("storyteller", "hero-subtitle", "Choosing the right words…"),
    Step("artisan", "hero-portrait", "Developing the portrait…"),
    Step("artisan", "hero-board", "Switching on the board…"),
    Step("artisan", "hero-actions", "Painting the buttons…"),
    Step("storyteller", "about-title", "Turning to page one…"),
    Step("storyteller", "about-text", "Telling the back story…"),
    Step("architect", "about-details", "Bolting on the details…"),
    Step("artisan", "about-sign", "Hanging a warning sign…"),
    Step("storyteller", "road-heading", "Naming the route…"),
    Step("artisan", "step-road", "Rolling out the tarmac…"),
    Step("storyteller", "step-text", "Noting down each stop…"),
    Step("artisan", "step-landmark", "Sketching the landmarks…"),
    Step("artisan", "road-sign", "Wishing you good luck…"),
    Step("storyteller", "projects-title", "Introducing the work…"),
    Step("architect", "card", "Lining up the cards…"),
    Step("storyteller", "card-text", "Describing each project…"),
    Step("artisan", "card-tags", "Mixing the colours…"),
    Step("artisan", "more-projects", "Pointing to GitHub…"),
    Step("storyteller", "skills-title", "Taking stock of skills…"),
    Step("architect", "skill-panel", "Fixing the skill boards…"),
    Step("artisan", "skill-bar", "Filling up the bars…"),
    Step("storyteller", "certifications-title", "Reading the certificates…"),
    Step("artisan", "cert-card", "Straightening the frames…"),
    Step("storyteller", "resume-title", "Summing up the journey…"),
    Step("architect", "resume-panel", "Clearing the desk…"),
    Step("storyteller", "resume-text", "Proofreading the resume…"),
    Step("artisan", "resume-actions", "Polishing the buttons…"),
    Step("storyteller", "contact-title", "Announcing the last exit…"),
    Step("architect", "contact-panel", "Planting the final sign…"),
    Step("storyteller", "contact-lead", "Writing the goodbye…"),
    Step("artisan", "contact-list", "Connecting the contacts…"),
)

# The "trouble" run fails here, to show that the page still gets built.
FAILS_AT = "about-text"


class Timed(NamedTuple):
    """An event and how long to wait before sending it."""

    wait: float
    event: BuildEvent


def play(scenario: Scenario) -> Iterator[Timed]:
    """The same events every time, so a dropped connection can pick up where it left off."""
    yield Timed(0, BuildStarted(mode="scripted"))
    for agent in ("architect", "storyteller", "artisan"):
        yield Timed(0, AgentStarted(agent=agent, message="Ready to build"))

    half = SECONDS_PER_TASK / 2
    for agent, task, message in STEPS:
        yield Timed(0, TaskStarted(agent=agent, task=task, message=message))
        yield Timed(half, TaskProgress(agent=agent, task=task, progress=0.5))
        if scenario == "trouble" and task == FAILS_AT:
            yield Timed(half, AgentError(agent=agent, task=task, message="Lost my notes"))
        else:
            yield Timed(half, TaskCompleted(agent=agent, task=task, message="Done"))

    yield Timed(0, BuildCompleted())
