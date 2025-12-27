function register() {
    let user = document.getElementById("regUsername").value;
    let pass = document.getElementById("regPassword").value;

    if (user === "" || pass === "") {
        alert("Fill all fields");
        return;
    }

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registration successful");
    window.location.href = "index.html";
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("user");
    let storedPass = localStorage.getItem("pass");

    if (user === storedUser && pass === storedPass) {
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid credentials");
    }
}

function logout() {
    window.location.href = "index.html";
}
