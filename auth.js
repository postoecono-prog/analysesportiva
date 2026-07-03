function login() {
    const user = document.getElementById("user").value;

    if (!user) {
        alert("Digite um nome");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (!users[user]) {
        users[user] = {
            premium: false,
            expira: null
        };
    }

    localStorage.setItem("currentUser", user);
    localStorage.setItem("users", JSON.stringify(users));

    window.location.href = "dashboard.html";
}