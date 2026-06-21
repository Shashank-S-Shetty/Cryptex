const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const signUpForm = document.querySelector(".sign-up-form");
const signInForm = document.querySelector(".sign-in-form");

// Switch between sign up and sign in forms
sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});

// Handle Sign-Up Form submission
signUpForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = signUpForm.querySelector('input[placeholder="Username"]').value;
  const email = signUpForm.querySelector('input[placeholder="Email"]').value;
  const password = signUpForm.querySelector('input[placeholder="Password"]').value;

  const response = await fetch('/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  });

  const data = await response.json();

  if (response.status === 201) {
    alert(data.message);
    signUpForm.reset();
    container.classList.remove("sign-up-mode");
  } else {
    alert(data.message);
  }
});

// Handle Sign-In Form submission
signInForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = signInForm.querySelector('input[placeholder="Username"]').value;
  const password = signInForm.querySelector('input[placeholder="Password"]').value;

  const response = await fetch('/signin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await response.json();

  if (response.ok) {
    alert(data.message);
    // Redirect to the server-protected route so session is verified server-side
    window.location.href = '/main';
  } else {
    alert(data.message || 'Sign in failed.');
  }
});
