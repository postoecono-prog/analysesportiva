async function login() {
    const user = document.getElementById("user").value;

    let res = await fetch("https://SEU-SERVIDOR/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user })
    });

    let data = await res.json();

    localStorage.setItem("user", user);

    window.location.href = "dashboard.html";
}