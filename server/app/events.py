"""The events an agent run is made of.

The browser checks the same shapes in src/experience/events/parse.ts. Change both together.
"""

from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field

AgentId = Literal["architect", "storyteller", "artisan"]

# Names a piece of the page, as in data-build="hero-title". Never a selector or any markup.
TaskId = Annotated[str, Field(pattern=r"^[a-z]+(-[a-z]+)*$", max_length=40)]

# Has to fit the label beside a cursor on a small phone.
Message = Annotated[str, Field(min_length=1, max_length=34)]


class Event(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)


class BuildStarted(Event):
    type: Literal["build.started"] = "build.started"
    # Shown to visitors. A run with real AI behind it will need a mode of its own.
    mode: Literal["scripted"]


class AgentStarted(Event):
    type: Literal["agent.started"] = "agent.started"
    agent: AgentId
    message: Message


class TaskStarted(Event):
    type: Literal["agent.task_started"] = "agent.task_started"
    agent: AgentId
    task: TaskId
    message: Message


class TaskProgress(Event):
    type: Literal["agent.progress"] = "agent.progress"
    agent: AgentId
    task: TaskId
    progress: Annotated[float, Field(ge=0, le=1)]


class TaskCompleted(Event):
    type: Literal["agent.task_completed"] = "agent.task_completed"
    agent: AgentId
    task: TaskId
    message: Message


class AgentError(Event):
    type: Literal["agent.error"] = "agent.error"
    agent: AgentId
    task: TaskId
    message: Message


class BuildCompleted(Event):
    type: Literal["build.completed"] = "build.completed"


BuildEvent = Annotated[
    BuildStarted | AgentStarted | TaskStarted | TaskProgress | TaskCompleted | AgentError | BuildCompleted,
    Field(discriminator="type"),
]
