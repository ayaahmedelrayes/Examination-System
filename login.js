const form = document.getElementById("login-form");
const email = document.getElementById("login-email");
const password = document.getElementById("login-password");
const message = document.getElementById("login-message");
const message2 = document.getElementById("pass-message");
const loginBtn = document.getElementById("login-btn");

// Step 7: Password visibility toggle
document.getElementById("toggle-login-pass").addEventListener("click", function () {
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
  this.textContent = type === "password" ? "👁" : "🙈";
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  message.textContent = "";
  message2.textContent = "";
  message.className = "text-danger small d-block mt-1";
  message2.className = "text-danger small d-block mt-1";

  // Show loading state
  loginBtn.disabled = true;
  loginBtn.textContent = "Signing in...";

  // Small delay to show loading state
  setTimeout(() => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find((u) => u.email === email.value.trim());

    if (!user) {
      message.textContent = "This email is not registered.";
      loginBtn.disabled = false;
      loginBtn.textContent = "Sign In";
    } else if (user.password !== password.value.trim()) {
      message2.textContent = "Incorrect password. Please try again.";
      loginBtn.disabled = false;
      loginBtn.textContent = "Sign In";
    } else {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(user));
      window.location.href = "index.html";
    }
  }, 300);
});
