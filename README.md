# AI Meeting Assistant

Full-stack meeting intelligence application built with **FastAPI**, **Google GenAI (`gemini-3.5-flash-lite`)**, and **Next.js (TypeScript + Tailwind CSS)**.

## Features
- Speaker-labeled audio transcription with timestamps
- Executive meeting summary and key topics
- Structured extraction of decisions and prioritized action items (with owner and due date when mentioned)
- One-click Markdown export and interactive action-item checklist

## Setup

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install fastapi uvicorn python-multipart pydantic python-dotenv google-genai