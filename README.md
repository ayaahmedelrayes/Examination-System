# Examination System

A front-end web application for conducting online exams with user authentication, question navigation, and result analysis.

## Features

- **User Registration & Login** — Form validation, duplicate email check, session management via localStorage
- **Protected Exam Page** — Redirects to login if not authenticated
- **Question Navigation** — Move forward/backward between questions, progress bar
- **Mark for Review** — Flag questions to revisit; click marked item to jump directly
- **Submit & Score** — Calculates correct answers and passes result to the result page
- **Result Page** — Displays student name, score, and a performance message
- **Password Visibility Toggle** — Show/hide password on all auth forms

## Tech Stack

- **HTML5 / CSS3 / SCSS**
- **Vanilla JavaScript (ES6 Modules)**
- **Bootstrap 5**

## Project Structure

```
├── index.html         # Exam page (protected)
├── login.html         # Sign in page
├── register.html      # Registration page
├── result.html        # Result display page
├── main.js            # Entry point — loads questions, initialises exam
├── Exam.js            # Exam logic (navigation, answers, scoring)
├── Question.js        # Question model
├── UI.js              # DOM rendering and event handling
├── main.css           # Compiled styles
├── main.scss          # SCSS source
└── abstract/
    └── _variables.scss  # Design tokens (colors, fonts, spacing)
```

## Getting Started

1. Clone the repository
2. Open `login.html` in your browser (no build step required)
3. Register a new account, then sign in to start the exam

> **Note:** This project uses `localStorage` for data persistence. In a production environment, authentication and data storage should be handled server-side with proper password hashing (e.g. bcrypt).

## Known Limitations

- Passwords are stored in plain text in localStorage — for demo purposes only
- Questions are hardcoded in `main.js` — a real system would fetch from an API
- No backend — all data is client-side only

## Future Improvements

- [ ] Timer / countdown per exam
- [ ] Multiple exam categories
- [ ] Admin panel to add/edit questions
- [ ] Backend API with real authentication
- [ ] Score history per user
