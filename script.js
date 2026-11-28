const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email-input");
const errorEl = document.getElementById("form-error");

const signupView = document.getElementById("signup-view");
const thanksView = document.getElementById("thanks-view");
const browseLink = document.getElementById("browse-link");
const brandReset = document.getElementById("brand-reset");

function showThanksView() {
  signupView.hidden = true;
  signupView.classList.remove("active");
  thanksView.hidden = false;
  thanksView.classList.add("active");
}

function showSignupView() {
  thanksView.hidden = true;
  thanksView.classList.remove("active");
  signupView.hidden = false;
  signupView.classList.add("active");
  errorEl.textContent = "";
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.textContent = "";

    if (!emailInput.value.trim()) {
      errorEl.textContent = "Please enter an email address.";
      emailInput.focus();
      return;
    }

    form.reset();
    showThanksView();
  });
}

if (browseLink) {
  browseLink.addEventListener("click", () => {
    showSignupView();
  });
}

if (brandReset) {
  brandReset.addEventListener("click", (event) => {
    event.preventDefault();
    showSignupView();
  });
}
