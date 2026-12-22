// Demo account. Real websites must check passwords on a server.
const DEMO_USER = { email: "user@food.com", password: "1234" };

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  // Login page
  if (localStorage.getItem("loggedInUser")) {
    location.replace("dashboard.html");
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      localStorage.setItem("loggedInUser", email);
      location.href = "dashboard.html";
    } else {
      document.getElementById("error").textContent = "Wrong email or password";
    }
  });
} else {
  // Dashboard page: block visitors who are not logged in
  const user = localStorage.getItem("loggedInUser");

  if (!user) {
    location.replace("index.html");
  } else {
    document.getElementById("welcome").textContent = "Hi, " + user.split("@")[0];
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      location.replace("index.html");
    });
  }
}
