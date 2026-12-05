from services.meeting_ai import analyze_meeting_audio

if __name__ == "__main__":
    result = analyze_meeting_audio("sample.mp3")
    print(result.model_dump_json(indent=2))