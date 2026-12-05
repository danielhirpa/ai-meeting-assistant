from typing import Optional
from pydantic import BaseModel, Field


class TranscriptTurn(BaseModel):
    speaker: str = Field(..., description="Speaker label such as Speaker 1 or named speaker")
    timestamp: Optional[str] = Field(default=None, description="Approximate MM:SS timestamp")
    text: str = Field(..., description="Spoken text for this turn")


class ActionItem(BaseModel):
    task: str = Field(..., description="Clear action item to complete")
    assignee: Optional[str] = Field(default=None, description="Person or team responsible if mentioned")
    due_date: Optional[str] = Field(default=None, description="Deadline or target date if mentioned")
    priority: str = Field(default="medium", description="low, medium, or high")


class DecisionItem(BaseModel):
    decision: str = Field(..., description="Key decision agreed upon in the meeting")
    context: Optional[str] = Field(default=None, description="Brief reason or context behind the decision")


class MeetingAnalysisResult(BaseModel):
    title: str = Field(..., description="Short descriptive title for the meeting")
    summary: str = Field(..., description="Concise executive summary of the discussion")
    key_topics: list[str] = Field(default_factory=list, description="Main topics covered")
    decisions: list[DecisionItem] = Field(default_factory=list, description="Important decisions made")
    action_items: list[ActionItem] = Field(default_factory=list, description="Extracted tasks and follow-ups")
    transcript: list[TranscriptTurn] = Field(default_factory=list, description="Speaker-labeled transcript")