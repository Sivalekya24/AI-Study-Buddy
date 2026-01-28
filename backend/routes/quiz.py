from flask import Blueprint, request, jsonify
import requests
import os

quiz_bp = Blueprint("quiz", __name__, url_prefix="/api/quiz")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

@quiz_bp.route("", methods=["POST"])
def generate_quiz():
    data = request.get_json()
    topic = data.get("topic")
    level = data.get("level", "medium")
    limit = data.get("limit", 100)
    if not topic:
        return jsonify({"error": "Topic is required"}), 400

    prompt = f"""
    Create{limit} multiple-choice questions on the topic "{topic}".
    Difficulty level: {level}.
    Each question should have 4 options and clearly mention the correct answer.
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
        "quiz": result["candidates"][0]["content"]["parts"][0]["text"]
    })
