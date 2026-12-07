const API_BASE_URL = "http://127.0.0.1:8000";

const tabButtons = document.querySelectorAll(".tab-btn");
const authForms = document.querySelectorAll(".auth-form");
const authTitle = document.getElementById("auth-title");
const authSubtitle = document.getElementById("auth-subtitle");
const formMessage = document.getElementById("form-message");

const EYE_OPEN_SVG = `
  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
  <circle cx="12" cy="12" r="3" />
`;

const EYE_OFF_SVG = `
  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
  <line x1="2" x2="22" y1="2" y2="22" />
`;

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
}

function clearMessage() {
  formMessage.textContent = "";
  formMessage.className = "form-message hidden";
}

// 1. Switch between Sign in and Create account tabs
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    clearMessage();
    tabButtons.forEach((b) => b.classList.remove("active"));
    authForms.forEach((form) => form.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");

    if (btn.dataset.target === "signin-form") {
      authTitle.textContent = "Welcome back";
      authSubtitle.textContent = "Sign in to submit support requests and track replies.";
    } else {
      authTitle.textContent = "Create your account";
      authSubtitle.textContent = "Register to submit support requests and track replies.";
    }
  });
});

// 2. Toggle password visibility
document.querySelectorAll(".toggle-password").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = btn.parentElement.querySelector("input");
    const svg = btn.querySelector(".eye-icon");

    if (input.type === "password") {
      input.type = "text";
      svg.innerHTML = EYE_OFF_SVG;
    } else {
      input.type = "password";
      svg.innerHTML = EYE_OPEN_SVG;
    }
  });
});

// 3. Connect Sign In to FastAPI
document.getElementById("signin-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMessage();

  const payload = {
    email: document.getElementById("signin-email").value.trim(),
    password: document.getElementById("signin-password").value,
  };

  try {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      showMessage(data.detail || "Invalid email or password.", "error");
      return;
    }

    if (data.access_token) {
      localStorage.setItem("token", data.access_token);
    }

    showMessage("Signed in successfully!", "success");
  } catch (err) {
    showMessage("Could not connect to the backend server.", "error");
  }
});

// 4. Connect Create Account to FastAPI
document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMessage();

  const payload = {
    name: document.getElementById("register-name").value.trim(),
    email: document.getElementById("register-email").value.trim(),
    password: document.getElementById("register-password").value,
  };

  try {
    const res = await fetch(`${API_BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      showMessage(data.detail || "Registration failed.", "error");
      return;
    }

    showMessage("Account created! You can now sign in.", "success");
    document.getElementById("register-form").reset();
    document.getElementById("tab-signin").click();
  } catch (err) {
    showMessage("Could not connect to the backend server.", "error");
  }
});
