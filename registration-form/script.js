const form = document.getElementById("registerForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const agree = document.getElementById("agree");
const clearBtn = document.getElementById("clearBtn");
const formMessage = document.getElementById("formMessage");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const agreeError = document.getElementById("agreeError");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setValid(input, errorElement) {
  input.classList.remove("invalid");
  input.classList.add("valid");
  errorElement.textContent = "";
}

function setInvalid(input, errorElement, message) {
  input.classList.remove("valid");
  input.classList.add("invalid");
  errorElement.textContent = message;
  formMessage.textContent = "";
  formMessage.classList.remove("success");
}

function validateUsername() {
  const value = username.value.trim();

  if (value === "") {
    setInvalid(username, usernameError, "Введіть ваше ім'я.");
    return false;
  }

  if (value.length < 2) {
    setInvalid(username, usernameError, "Ім'я повинно містити мінімум 2 символи.");
    return false;
  }

  setValid(username, usernameError);
  return true;
}

function validateEmail() {
  const value = email.value.trim();

  if (value === "") {
    setInvalid(email, emailError, "Введіть вашу електронну пошту.");
    return false;
  }

  if (!emailPattern.test(value)) {
    setInvalid(email, emailError, "Введіть коректну адресу email.");
    return false;
  }

  setValid(email, emailError);
  return true;
}

function validatePassword() {
  const value = password.value;

  if (value.trim() === "") {
    setInvalid(password, passwordError, "Введіть пароль.");
    return false;
  }

  if (value.length < 6) {
    setInvalid(password, passwordError, "Пароль повинен містити мінімум 6 символів.");
    return false;
  }

  setValid(password, passwordError);
  return true;
}

function validateConfirmPassword() {
  const value = confirmPassword.value;

  if (value === "") {
    setInvalid(confirmPassword, confirmPasswordError, "Підтвердіть пароль.");
    return false;
  }

  if (value !== password.value) {
    setInvalid(confirmPassword, confirmPasswordError, "Паролі не збігаються.");
    return false;
  }

  setValid(confirmPassword, confirmPasswordError);
  return true;
}

function validateAgree() {
  if (!agree.checked) {
    setInvalid(agree, agreeError, "Потрібно погодитися з умовами.");
    return false;
  }

  setValid(agree, agreeError);
  return true;
}

username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);
password.addEventListener("input", () => {
  validatePassword();
  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
});
confirmPassword.addEventListener("input", validateConfirmPassword);
agree.addEventListener("change", validateAgree);

username.addEventListener("blur", validateUsername);
email.addEventListener("blur", validateEmail);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);
agree.addEventListener("blur", validateAgree);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isUsernameValid = validateUsername();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isAgreeValid = validateAgree();

  if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid && isAgreeValid) {
    formMessage.textContent = "Форму успішно заповнено!";
    formMessage.classList.add("success");
  } else {
    formMessage.textContent = "";
    formMessage.classList.remove("success");
  }
});

clearBtn.addEventListener("click", () => {
  const inputs = [username, email, password, confirmPassword];
  const errors = [usernameError, emailError, passwordError, confirmPasswordError, agreeError];

  inputs.forEach((input) => {
    input.value = "";
    input.classList.remove("valid", "invalid");
  });

  agree.checked = false;
  agree.classList.remove("valid", "invalid");

  errors.forEach((error) => {
    error.textContent = "";
  });

  formMessage.textContent = "";
  formMessage.classList.remove("success");
});
