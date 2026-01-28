from flask import Blueprint, request, jsonify
import requests
import os

explain_bp = Blueprint("explain", __name__, url_prefix="/api/explain")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

@explain_bp.route("", methods=["POST"])
def explain_concept():
    data = request.get_json()
    topic = data.get("topic")

    if not topic:
        return jsonify({"error": "Topic is required"}), 400

    url = (
        "https://generativelanguage.googleapis.com/v1/models/"
        f"gemini-2.5-flash-lite:generateContent?key={GEMINI_API_KEY}"
    )

    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": f"Explain {topic} in simple terms with examples."
                    }
                ]
            }
        ]
    }

    response = requests.post(url, json=payload)
    result = response.json()

    if "candidates" not in result:
        return jsonify({"error": result}), 500

    return jsonify({
        "result": result["candidates"][0]["content"]["parts"][0]["text"]
    })
