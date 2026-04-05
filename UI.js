export class UI {
  constructor(exam) {
    this.exam = exam;
    this.questionText = document.querySelector(".question__qc");
    this.labels = document.querySelectorAll(".form-check-label");
    this.radios = document.querySelectorAll(".form-check-input");

    this.nextBtn = document.querySelector(".btn-outline-primary");
    this.previousBtn = document.querySelector(".btn-outline-secondary");
    this.markBtn = document.querySelector(".btn-outline-warning");
    this.submitBtn = document.querySelector(".btn-submit");

    this.progress = document.querySelector(".progress-bar");
    this.markContainer = document.querySelector(".change__markQ");
    this.questionCounter = document.querySelector(".question__counter");
  }

  renderQuestion() {
    const q = this.exam.getCurrentQuestion();
    this.questionText.textContent = q.text;

    // Update question counter
    if (this.questionCounter) {
      this.questionCounter.textContent = `Question ${this.exam.currentIndex + 1} of ${this.exam.questions.length}`;
    }

    this.labels.forEach((label, i) => {
      label.textContent = q.choices[i];
      this.radios[i].checked = this.exam.answers[this.exam.currentIndex] === i;
    });

    // Step 6: Show submit button on last question
    const isLast = this.exam.currentIndex === this.exam.questions.length - 1;
    if (this.submitBtn) {
      this.submitBtn.style.display = isLast ? "inline-block" : "none";
    }
    if (this.nextBtn) {
      this.nextBtn.style.display = isLast ? "none" : "inline-block";
    }

    this.updateProgress();
    this.updateMarkButton();
  }

  updateProgress() {
    const pct = this.exam.getProgress();
    this.progress.style.width = pct + "%";
    this.progress.setAttribute("aria-valuenow", pct);
  }

  // Highlight mark button if current question is marked
  updateMarkButton() {
    const isMarked = this.exam.marked.includes(this.exam.currentIndex);
    if (this.markBtn) {
      this.markBtn.classList.toggle("active-mark", isMarked);
    }
  }

  events() {
    // Save answer on radio change
    this.radios.forEach((radio, i) => {
      radio.addEventListener("change", () => {
        this.exam.saveAnswer(i);
      });
    });

    // Next button
    this.nextBtn && this.nextBtn.addEventListener("click", () => {
      this.exam.next();
      this.renderQuestion();
    });

    // Previous button
    this.previousBtn && this.previousBtn.addEventListener("click", () => {
      this.exam.prev();
      this.renderQuestion();
    });

    // Mark button
    this.markBtn && this.markBtn.addEventListener("click", () => {
      this.exam.markQuestion();
      this.renderMark();
      this.updateMarkButton();
    });

    // Step 6: Submit button - calculate score and go to result
    this.submitBtn && this.submitBtn.addEventListener("click", () => {
      const unanswered = this.exam.answers.filter((a) => a === null).length;
      if (unanswered > 0) {
        const confirmSubmit = confirm(
          `You have ${unanswered} unanswered question(s). Submit anyway?`
        );
        if (!confirmSubmit) return;
      }

      const score = this.exam.getScore();
      const total = this.exam.questions.length;
      const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

      localStorage.setItem(
        "examResult",
        JSON.stringify({
          name: `${currentUser.fname || "Student"} ${currentUser.lname || ""}`.trim(),
          score,
          total,
        })
      );
      window.location.href = "result.html";
    });
  }

  // Step 3: Fix mark navigation - set currentIndex before rendering
  renderMark() {
    this.markContainer.innerHTML = "";

    if (this.exam.marked.length === 0) {
      this.markContainer.style.display = "none";
      return;
    }

    this.markContainer.style.display = "block";

    const title = document.createElement("div");
    title.textContent = "Marked Questions";
    title.classList.add("marked-title");
    this.markContainer.appendChild(title);

    this.exam.marked.forEach((index) => {
      const div = document.createElement("div");
      div.textContent = `Q${index + 1}`;
      div.classList.add("marked-question");

      // Fixed: set currentIndex before rendering
      div.addEventListener("click", () => {
        this.exam.currentIndex = index;
        this.renderQuestion();
        this.renderMark();
      });

      this.markContainer.appendChild(div);
    });
  }
}
