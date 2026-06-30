const user = JSON.parse(localStorage.getItem("user"));

if (user && document.getElementById("userEmail")) {
    document.getElementById("userEmail").textContent = user.email;
}

function toggleSidebar(){
    document.querySelector(".sidebar").classList.toggle("active");
    document.querySelector(".overlay").classList.toggle("active");
}

// =========================
// APPOINTMENT ACTIONS
// =========================

// VIEW
document.querySelectorAll(".btn.view").forEach((btn) => {
    btn.addEventListener("click", function () {
        const card = this.closest(".doctor-card");
        const title = card.querySelector("h3").innerText;

        alert("📋 Viewing details for:\n\n" + title);
    });
});

// RESCHEDULE
document.querySelectorAll(".btn.edit").forEach((btn) => {
    btn.addEventListener("click", function () {
        const card = this.closest(".doctor-card");
        const title = card.querySelector("h3").innerText;

        const newDate = prompt("Enter new date (e.g. 25 July 2026):");
        if (!newDate) return;

        const newTime = prompt("Enter new time (e.g. 3:00 PM):");
        if (!newTime) return;

        // Update UI (simple demo)
        const dateText = card.querySelector(".fa-calendar").parentElement;
        const timeText = card.querySelector(".fa-clock").parentElement;

        dateText.innerHTML = `<i class="fa fa-calendar"></i> ${newDate}`;
        timeText.innerHTML = `<i class="fa fa-clock"></i> ${newTime}`;

        alert("📅 Appointment rescheduled successfully!");
    });
});

// CANCEL
document.querySelectorAll(".btn.delete").forEach((btn) => {
    btn.addEventListener("click", function () {
        const card = this.closest(".doctor-card");
        const title = card.querySelector("h3").innerText;

        const confirmCancel = confirm(
            "Are you sure you want to cancel?\n\n" + title
        );

        if (confirmCancel) {
            card.style.transition = "0.4s ease";
            card.style.transform = "scale(0.8)";
            card.style.opacity = "0";

            setTimeout(() => {
                card.remove();
            }, 400);

            alert("❌ Appointment cancelled successfully!");
        }
    });
});

// =========================
// VIEW REPORT BUTTON ONLY
// =========================

document.querySelectorAll(".report-btn").forEach((btn) => {
    btn.addEventListener("click", function () {

        const card = this.closest(".report-card");

        const title = card.querySelector("h3").innerText;
        const date = card.querySelector("p").innerText;
        const status = card.querySelector(".tag")?.innerText || "N/A";

        alert(
            "📊 REPORT DETAILS\n\n" +
            "Title: " + title + "\n" +
            date + "\n" +
            "Status: " + status + "\n\n" +
            "This is a preview of your medical report."
        );
    });
});

// =========================
// SETTINGS VALIDATION + SAVE
// =========================

const updateBtn = document.querySelector(".profile-card .settings-btn");
const changePwdBtn = document.querySelector(".password-card .settings-btn");
const savePrefBtn = document.querySelector(".notify-card .settings-btn");

// =========================
// LOAD SAVED DATA (AUTO FILL)
// =========================
window.addEventListener("load", () => {
    const savedProfile = JSON.parse(localStorage.getItem("clientProfile"));

    if (savedProfile) {
        document.querySelector(".profile-card input[type='text']").value = savedProfile.name || "";
        document.querySelector(".profile-card input[type='email']").value = savedProfile.email || "";
        document.querySelectorAll(".profile-card input[type='text']")[1].value = savedProfile.phone || "";
    }

    const savedPref = JSON.parse(localStorage.getItem("clientPrefs"));
    if (savedPref) {
        document.querySelectorAll(".notify-card input")[0].checked = savedPref.appointments;
        document.querySelectorAll(".notify-card input")[1].checked = savedPref.treatment;
        document.querySelectorAll(".notify-card input")[2].checked = savedPref.marketing;
    }
});


// =========================
// PROFILE UPDATE
// =========================
updateBtn.addEventListener("click", () => {

    const nameInput = document.querySelector(".profile-card input[type='text']");
    const emailInput = document.querySelector(".profile-card input[type='email']");
    const phoneInput = document.querySelectorAll(".profile-card input[type='text']")[1];

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    // EMPTY CHECK
    if (!name || !email || !phone) {
        alert("⚠ Please fill all profile fields");
        return;
    }

    // NAME VALIDATION
    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("⚠ Name must contain only alphabets");
        return;
    }

    // EMAIL VALIDATION
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("⚠ Enter a valid email address");
        return;
    }

    // PHONE VALIDATION
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("⚠ Phone number must be exactly 10 digits");
        return;
    }

    // SAVE TO LOCALSTORAGE
    const profileData = { name, email, phone };
    localStorage.setItem("clientProfile", JSON.stringify(profileData));

    alert("✅ Profile updated successfully!");

    // CLEAR FORM (optional)
    nameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
});


// =========================
// PASSWORD CHANGE
// =========================
changePwdBtn.addEventListener("click", () => {

    const inputs = document.querySelectorAll(".password-card input");
    const currentPwd = inputs[0].value.trim();
    const newPwd = inputs[1].value.trim();
    const confirmPwd = inputs[2].value.trim();

    if (!currentPwd || !newPwd || !confirmPwd) {
        alert("⚠ Please fill all password fields");
        return;
    }

    if (newPwd.length < 6) {
        alert("⚠ New password must be at least 6 characters");
        return;
    }

    if (newPwd !== confirmPwd) {
        alert("⚠ Passwords do not match");
        return;
    }

    alert("🔒 Password changed successfully!");

    // CLEAR PASSWORD FIELDS
    inputs[0].value = "";
    inputs[1].value = "";
    inputs[2].value = "";
});


// =========================
// SAVE NOTIFICATION PREFERENCES
// =========================
savePrefBtn.addEventListener("click", () => {

    const prefs = {
        appointments: document.querySelectorAll(".notify-card input")[0].checked,
        treatment: document.querySelectorAll(".notify-card input")[1].checked,
        marketing: document.querySelectorAll(".notify-card input")[2].checked
    };

    localStorage.setItem("clientPrefs", JSON.stringify(prefs));

    alert("🔔 Preferences saved successfully!");
});