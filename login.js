AOS.init();

/* =========================
FORM ELEMENTS
========================= */
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginHTMLForm = document.querySelector("#loginForm form");
const signupHTMLForm = document.querySelector("#signupForm form");

/* =========================
TAB SWITCH
========================= */
loginTab.onclick = () => {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
};

signupTab.onclick = () => {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
};

/* =========================
NAV LINKS (IMPORTANT)
========================= */
document.getElementById("goSignup").onclick = (e) => {
    e.preventDefault();
    signupTab.click();
};

document.getElementById("goLogin").onclick = (e) => {
    e.preventDefault();
    loginTab.click();
};

/* =========================
DROPDOWN LOGIN
========================= */
function toggleDropdown() {
    document.getElementById("dropdownList").classList.toggle("show");
}

function selectRole(role) {
    document.getElementById("selectedRole").innerText = role;
    document.getElementById("dropdownList").classList.remove("show");
}

/* =========================
DROPDOWN SIGNUP
========================= */
function toggleSignupDropdown() {
    document.getElementById("signupDropdownList").classList.toggle("show");
}

function selectSignupRole(role) {
    document.getElementById("selectedSignupRole").innerText = role;
    document.getElementById("signupDropdownList").classList.remove("show");
}

/* CLOSE DROPDOWN OUTSIDE CLICK */
document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
        document.querySelectorAll(".dropdown-list")
            .forEach(d => d.classList.remove("show"));
    }
});

/* =========================
PASSWORD TOGGLE
========================= */
function togglePassword(id, icon) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

/* =========================
SIGNUP VALIDATION
========================= */
signupHTMLForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = e.target.querySelector('input[type="text"]').value.trim();
    const email = e.target.querySelector('input[type="email"]').value.trim();
    const phone = e.target.querySelector('input[type="tel"]').value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    const role = document.getElementById("selectedSignupRole").innerText;

    if (role === "Select Role") {
        alert("⚠ Please select role");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("⚠ Name must contain only alphabets");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("⚠ Enter valid email");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("⚠ Phone must be 10 digits");
        return;
    }

    if (password.length < 6) {
        alert("⚠ Password must be at least 6 characters");
        return;
    }

    if (password !== confirm) {
        alert("⚠ Passwords do not match");
        return;
    }

    alert("✅ Signup successful!");

    // CLEAR FORM
    signupHTMLForm.reset();
    document.getElementById("selectedSignupRole").innerText = "Select Role";

    // GO TO LOGIN
    loginTab.click();
});

/* =========================
LOGIN VALIDATION
========================= */
loginHTMLForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const role = document.getElementById("selectedRole").innerText;
    const email = e.target.querySelector('input[type="email"]').value.trim();
    const password = document.getElementById("loginPassword").value;

    if (role === "Select Role") {
        alert("⚠ Please select role");
        return;
    }

    if (!email || !password) {
        alert("⚠ Fill all fields");
        return;
    }

    if (password.length < 6) {
        alert("⚠ Password must be at least 6 characters");
        return;
    }

    alert("✅ Login successful!");

    // ✅ STORE USER DATA IN LOCALSTORAGE
    const userData = {
        email: email,
        role: role
    };

    localStorage.setItem("user", JSON.stringify(userData));

    // CLEAR FORM
    loginHTMLForm.reset();
    document.getElementById("selectedRole").innerText = "Select Role";

    // REDIRECT
    if (role === "Admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "client.html";
    }
});