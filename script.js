const pwd = document.getElementById("pwd");

pwd.addEventListener("keyup", check);

function check() {
    let p = pwd.value;
    let score = 0;

    if (p.length >= 8) { score++; set("len", true); } else set("len", false);
    if (/[A-Z]/.test(p)) { score++; set("up", true); } else set("up", false);
    if (/[a-z]/.test(p)) { score++; set("low", true); } else set("low", false);
    if (/[0-9]/.test(p)) { score++; set("num", true); } else set("num", false);
    if (/[^A-Za-z0-9]/.test(p)) { score++; set("sp", true); } else set("sp", false);

    const strength = document.getElementById("strength");
    const fill = document.getElementById("fill");

    if (score <= 2) {
        strength.innerText = "Strength: Weak";
        strength.style.color = "red";
        fill.style.width = "30%";
        fill.style.background = "red";
    } 
    else if (score <= 4) {
        strength.innerText = "Strength: Medium";
        strength.style.color = "orange";
        fill.style.width = "60%";
        fill.style.background = "orange";
    } 
    else {
        strength.innerText = "Strength: Strong";
        strength.style.color = "green";
        fill.style.width = "100%";
        fill.style.background = "green";
    }
}

function set(id, ok) {
    document.getElementById(id).className = ok ? "valid" : "invalid";
}

function toggle() {
    pwd.type = pwd.type === "password" ? "text" : "password";
}
