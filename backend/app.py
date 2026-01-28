from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv


# Load environment variables (.env)
load_dotenv()

# Create Flask app
app = Flask(__name__)
CORS(app)

# Import routes
from routes.explain import explain_bp

# Register blueprints
app.register_blueprint(explain_bp)

from routes.summarize import summarize_bp
app.register_blueprint(summarize_bp)

from routes.quiz import quiz_bp
app.register_blueprint(quiz_bp)

from routes.flashcards import flashcards_bp
app.register_blueprint(flashcards_bp)

# Health check route
@app.route("/")
def home():
    return {"message": "AI Study Buddy Backend Running Successfully"}

# Run server
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
