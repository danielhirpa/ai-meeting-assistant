import os
from dotenv import load_dotenv
from google import genai
from google.genai import types
from schemas import MeetingAnalysisResult

load_dotenv()


def _get_client() -> genai.Client:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set in the environment or .env file.")
    return genai.Client(api_key=api_key)


def analyze_meeting_audio(file_path: str, model: str = "gemini-3.5-flash-lite") -> MeetingAnalysisResult:
    client = _get_client()
    uploaded_file = None

    try:
        uploaded_file = client.files.upload(file=file_path)

        prompt = (
            "Listen carefully to this meeting recording. "
            "1. Produce an accurate, speaker-labeled transcript with MM:SS timestamps where clear. "
            "2. Write a concise executive summary and list the main topics. "
            "3. Extract all concrete action items (task, assignee, due_date, priority) and important decisions made."
        )

        response = client.models.generate_content(
            model=model,
            contents=[uploaded_file, prompt],
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=MeetingAnalysisResult,
                temperature=0.2,
            ),
        )

        if not response.text:
            raise RuntimeError("Gemini returned an empty response.")

        return MeetingAnalysisResult.model_validate_json(response.text)

    finally:
        if uploaded_file and getattr(uploaded_file, "name", None):
            try:
                client.files.delete(name=uploaded_file.name)
            except Exception:
                pass