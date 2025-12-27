function register() {
  const user = document.getElementById("regUser").value;
  const pass = document.getElementById("regPass").value;

  localStorage.setItem("user", user);
  localStorage.setItem("pass", pass);

  alert("Registration successful");
  window.location.href = "index.html";
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  const savedUser = localStorage.getItem("user");
  const savedPass = localStorage.getItem("pass");

  if (user === savedUser && pass === savedPass) {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}

function logout() {
  window.location.href = "index.html";
}
