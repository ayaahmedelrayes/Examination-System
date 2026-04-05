const form = document.getElementById("registration-form");
const firstName = document.getElementById("first-name");
const fnameError = document.getElementById("fname-error");
const lastName = document.getElementById("last-name");
const lnameError = document.getElementById("lname-error");
const email = document.getElementById("email-address");
const emailError = document.getElementById("email-error");
const password = document.getElementById("password");
const passwordError = document.getElementById("password-error");
const confirmPass = document.getElementById("confirm-password");
const repasswordError = document.getElementById("repassword-error");

// Step 7: Password visibility toggles
document.getElementById("toggle-reg-pass").addEventListener("click", function () {
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
  this.textContent = type === "password" ? "👁" : "🙈";
});

document.getElementById("toggle-confirm-pass").addEventListener("click", function () {
  const type = confirmPass.type === "password" ? "text" : "password";
  confirmPass.type = type;
  this.textContent = type === "password" ? "👁" : "🙈";
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;
  const nameRegex = /^[a-zA-Z]{3,15}$/;

  if (!nameRegex.test(firstName.value)) {
    isValid = false;
    firstName.style.borderColor = "red";
    fnameError.classList.remove("d-none");
  } else {
    fnameError.classList.add("d-none");
    firstName.style.borderColor = "green";
  }

  if (!nameRegex.test(lastName.value)) {
    isValid = false;
    lastName.style.borderColor = "red";
    lnameError.classList.remove("d-none");
  } else {
    lastName.style.borderColor = "green";
    lnameError.classList.add("d-none");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    isValid = false;
    emailError.classList.remove("d-none");
    email.style.borderColor = "red";
  } else {
    emailError.classList.add("d-none");
    email.style.borderColor = "green";
  }

  if (password.value.length < 8) {
    isValid = false;
    passwordError.classList.remove("d-none");
    password.style.borderColor = "red";
  } else {
    passwordError.classList.add("d-none");
    password.style.borderColor = "green";
  }

  if (confirmPass.value !== password.value || confirmPass.value.length < 8) {
    isValid = false;
    repasswordError.classList.remove("d-none");
    confirmPass.style.borderColor = "red";
  } else {
    repasswordError.classList.add("d-none");
    confirmPass.style.borderColor = "green";
  }

  if (isValid) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let existing = users.find((u) => u.email === email.value.trim());

    if (existing) {
      emailError.innerText = "This email is already registered. Try signing in.";
      emailError.classList.remove("d-none");
      email.style.borderColor = "red";
      return;
    }

    // Note: In production, passwords should be hashed (e.g. bcrypt).
    // localStorage is used here for demo purposes only.
    let newUser = {
      fname: firstName.value.trim(),
      lname: lastName.value.trim(),
      email: email.value.trim(),
      password: password.value.trim(),
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    window.location.replace("login.html");
  }
});
