const loginPage = document.querySelector(".login-page");
const kioskPage = document.querySelector("#kiosk-page");
const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const formError = document.querySelector("#form-error");

document.querySelector(".password-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  button.setAttribute("aria-pressed", String(isPassword));
  button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    formError.textContent = "Please enter your email and password.";
    (!email ? emailInput : passwordInput).focus();
    return;
  }

  if (!email.includes("@")) {
    formError.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  formError.textContent = "";
  loginForm.querySelector(".sign-in").textContent = "Signing in...";
  window.setTimeout(() => {
    loginForm.querySelector(".sign-in").textContent = "Sign In Securely";
    formError.textContent = "Demo mode: connect this form to your school account system.";
  }, 700);
});

function openKiosk() {
  loginPage.hidden = true;
  kioskPage.hidden = false;
  document.querySelector("#card-uid").focus();
}

function closeKiosk() {
  kioskPage.hidden = true;
  loginPage.hidden = false;
}

document.querySelector("#kiosk-button").addEventListener("click", openKiosk);
document.querySelector("#back-button").addEventListener("click", closeKiosk);

function updateClock() {
  document.querySelector("#clock").textContent = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(new Date());
}

updateClock();
window.setInterval(updateClock, 1000);

document.querySelector("#scan-button").addEventListener("click", () => {
  const uid = document.querySelector("#card-uid").value.trim();
  const result = document.querySelector("#scan-result");
  result.textContent = uid ? `Card UID ${uid.toUpperCase()} recorded — demo mode` : "Please enter a Card UID.";
});

document.querySelector("#card-uid").addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.querySelector("#scan-button").click();
});
