from flask import Blueprint, request, jsonify
import requests
import os

flashcards_bp = Blueprint("flashcards", __name__, url_prefix="/api/flashcards")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

@flashcards_bp.route("", methods=["POST"])
def generate_flashcards():
    data = request.get_json()
    topic = data.get("topic")
    count = data.get("count", 100)

    if not topic:
        return jsonify({"error": "Topic is required"}), 400

    prompt = f"""
Create {count} flashcards for the topic "{topic}".

Return the result STRICTLY in this JSON format:
[
  {{
    "question": "...",
    "answer": "..."
  }}
]

Keep answers short and clear.
"""

    url = (
        "https://generativelanguage.googleapis.com/v1/models/"
        f"gemini-2.5-flash-lite:generateContent?key={GEMINI_API_KEY}"
    )

    payload = {
        "contents": [
            {
                "parts": [
                    {"text": prompt}
                ]
            }
        ]
    }

    response = requests.post(url, json=payload)
    result = response.json()

    if "candidates" not in result:
        return jsonify({"error": result}), 500

    return jsonify({
        "flashcards": result["candidates"][0]["content"]["parts"][0]["text"]
    })
