export class Exam {
  constructor(questions) {
    this.questions = questions;
    this.currentIndex = 0;
    this.answers = new Array(questions.length).fill(null);
    this.marked = [];
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  next() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  saveAnswer(answerIndex) {
    this.answers[this.currentIndex] = answerIndex;
  }

  markQuestion() {
    const index = this.currentIndex;
    const pos = this.marked.indexOf(index);
    if (pos !== -1) {
      this.marked.splice(pos, 1);
    } else {
      this.marked.push(index);
    }
  }

  getProgress() {
    return ((this.currentIndex + 1) / this.questions.length) * 100;
  }

  // Step 4: Fix score calculation (answers are 0-based, correct is 0-based)
  getScore() {
    let score = 0;
    this.questions.forEach((q, i) => {
      if (this.answers[i] === q.correct) {
        score++;
      }
    });
    return score;
  }

  isComplete() {
    return this.answers.every((a) => a !== null);
  }
}
