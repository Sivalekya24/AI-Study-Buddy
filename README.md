🤖 AI Study Buddy

AI Study Buddy is an AI-powered learning assistant designed to help students understand concepts, summarize notes, generate quizzes, and revise using interactive flashcards.

The system integrates Google Gemini AI with a React frontend and Flask backend to create an intelligent study platform.

---

🚀 Features

🧠 Explain Concept

Generate clear AI explanations for complex topics in simple terms.

📄 Summarize Notes

Convert long study notes into short, structured summaries.

❓ Quiz Generator

Automatically generate multiple-choice quizzes to test understanding.

🃏 Flashcards

Interactive flashcards for active recall and spaced repetition.

📊 AI Intelligence Panel

Displays AI performance metrics and adaptive learning insights.

📈 Learning Analytics

Tracks user progress through:

- 🔥 Day Streak
- 🎯 Weekly Goal
- 📊 Average Quiz Score

---

🏗️ System Architecture

graph TD
User --> ReactFrontend
ReactFrontend --> FlaskAPI
FlaskAPI --> GeminiAI
GeminiAI --> FlaskAPI
FlaskAPI --> ReactFrontend
ReactFrontend --> User

---

🧰 Tech Stack

Frontend

- React.js
- Vite
- CSS
- React Icons

Backend

- Python
- Flask
- Flask-CORS
- Google Gemini API

Tools

- Git
- GitHub
- VS Code

---

📂 Project Structure

AI-Study-Buddy
│
├── backend
│   ├── app.py
│   ├── requirements.txt
│   └── routes
│       ├── explain.py
│       ├── summarize.py
│       ├── quiz.py
│       └── flashcards.py
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Explain.jsx
│   │   │   ├── Summarize.jsx
│   │   │   ├── Quiz.jsx
│   │   │   ├── Flashcards.jsx
│   │   │   └── AIPanel.jsx
│   │   │
│   │   ├── components
│   │   ├── styles
│   │   └── utils
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docs
│   ├── dashboard.png
│   ├── explain.png
│   ├── summarize.png
│   ├── quiz.png
│   ├── flashcards.png
│   └── aipanel.png
│
└── README.md

---

⚙️ Installation & Setup

1️⃣ Clone the Repository

git clone https://github.com/Sivalekya24/AI-Study-Buddy.git
cd AI-Study-Buddy

---

🖥️ Run Backend

Navigate to backend folder:

cd backend

Install dependencies:

pip install -r requirements.txt

Create ".env" file:

GEMINI_API_KEY=your_api_key_here

Run server:

python app.py

Backend runs on:

http://127.0.0.1:5000

---

🌐 Run Frontend

Open another terminal:

cd frontend
npm install
npm run dev

Frontend runs on:

http://localhost:5173

---

📸 Application Screenshots

Dashboard

"Dashboard" (docs/dashboard.png)

Explain Concept

"Explain" (docs/explain.png)

Summarize Notes

"Summarize" (docs/summarize.png)

Quiz Generator

"Quiz" (docs/quiz.png)

Flashcards

"Flashcards" (docs/flashcards.png)

AI Intelligence Panel

"AI Panel" (docs/aipanel.png)

---

🔄 Application Workflow

User Input
   ↓
React Frontend
   ↓
Flask REST API
   ↓
Gemini AI Processing
   ↓
Response Generated
   ↓
Displayed in UI

---

🧠 AI Model Used

Google Gemini 2.5 Flash

Capabilities used:

- Natural language explanation
- Text summarization
- Question generation
- Flashcard creation

---

📊 Learning Analytics

The system tracks user progress including:

- Daily learning streak
- Weekly learning goals
- Quiz accuracy
- AI interaction metrics

These analytics are displayed in the AI Intelligence Panel.

---

🔐 Environment Variables

Backend requires:

GEMINI_API_KEY

⚠️ Never upload ".env" file to GitHub.

---

📌 Future Improvements

- User authentication system
- Database integration
- Personalized AI learning recommendations
- Progress visualization charts
- Full cloud deployment

---

👨‍💻 Author

Sivalekya D
CSE – Artificial Intelligence
PBR Visvodaya Institute of Technology and Science

---

⭐ GitHub Repository

https://github.com/Sivalekya24/AI-Study-Buddy
