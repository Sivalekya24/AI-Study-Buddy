from flask import Blueprint, request, jsonify
import requests
import os

summarize_bp = Blueprint("summarize", __name__, url_prefix="/api/summarize")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

@summarize_bp.route("", methods=["POST"])
def summarize_notes():
    data = request.get_json()
    notes = data.get("notes")

    if not notes:
        return jsonify({"error": "Notes are required"}), 400

    url = (
        "https://generativelanguage.googleapis.com/v1/models/"
        f"gemini-2.5-flash-lite:generateContent?key={GEMINI_API_KEY}"
    )

    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": f"Summarize the following notes clearly:\n\n{notes}"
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
        "summary": result["candidates"][0]["content"]["parts"][0]["text"]
    })
