import { Question } from "./Question.js";
import { Exam } from "./Exam.js";
import { UI } from "./UI.js";

// Step 5: Auth guard - redirect to login if not logged in
const isLoggedIn = localStorage.getItem("isLoggedIn");
if (!isLoggedIn) {
  window.location.replace("login.html");
}

// Questions use 0-based correct index
const questions = [
  new Question("What is 2 + 2?", ["2", "3", "4", "5"], 2),
  new Question("Which language runs in the browser?", ["Python", "Java", "JavaScript", "C++"], 2),
  new Question("What does HTML stand for?", [
    "Hyper Text Markup Language",
    "High Tech Modern Language",
    "Hyper Transfer Markup Logic",
    "Home Tool Markup Language"
  ], 0),
  new Question("Which of these is a JavaScript framework?", ["Django", "Laravel", "React", "Flask"], 2),
  new Question("What does CSS stand for?", [
    "Cascading Style Sheets",
    "Creative Style System",
    "Computer Style Syntax",
    "Cascading Syntax Sheets"
  ], 0),
];

const exam = new Exam(questions);
const ui = new UI(exam);

ui.renderQuestion();
ui.events();
ui.renderMark();
