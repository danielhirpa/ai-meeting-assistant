import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def test_transcribe(file_path: str):
    print("Uploading audio to Gemini Files API...")
    audio_file = client.files.upload(file=file_path)
    
    print("Transcribing...")
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=[
            "Transcribe this audio accurately. Identify distinct speakers (e.g., Speaker 1, Speaker 2).",
            audio_file
        ]
    )
    
    # Clean up the file from Google's servers after processing
    client.files.delete(name=audio_file.name)
    print("\n--- Transcript ---\n")
    print(response.text)

if __name__ == "__main__":
    test_transcribe("sample.mp3")  # Replace with your test audio filename