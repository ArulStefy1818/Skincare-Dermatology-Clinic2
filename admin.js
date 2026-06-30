// suppose this is coming from backend / localStorage / login response
const userData = JSON.parse(localStorage.getItem("user")); 
// OR response from API: const userData = response;

document.getElementById("userEmail").textContent = userData.email;

function toggleSidebar(){
    document.querySelector(".sidebar").classList.toggle("active");
    document.querySelector(".overlay").classList.toggle("active");
}


/* =========================
GLOBAL EVENT HANDLER (FIXED)
========================= */
document.addEventListener("click", function(e){

    let btn = e.target.closest("button");
    if(!btn) return;

    let type = btn.dataset.type;
    let row = btn.closest("tr");

    /* ================= PATIENT ================= */
    if(type === "patient"){

        if(btn.classList.contains("view")){
            alert(
                "🧑‍⚕️ Patient Details\n\n" +
                "ID: " + row.cells[0].innerText + "\n" +
                "Name: " + row.cells[1].innerText + "\n" +
                "Age: " + row.cells[2].innerText + "\n" +
                "Condition: " + row.cells[3].innerText + "\n" +
                "Treatment: " + row.cells[4].innerText + "\n" +
                "Status: " + row.cells[5].innerText + "\n" +
                "Last Visit: " + row.cells[6].innerText
            );
        }

        if(btn.classList.contains("edit")){
            let name = prompt("Edit Name:", row.cells[1].innerText);
            let age = prompt("Edit Age:", row.cells[2].innerText);
            let condition = prompt("Edit Condition:", row.cells[3].innerText);
            let treatment = prompt("Edit Treatment:", row.cells[4].innerText);

            if(name) row.cells[1].innerText = name;
            if(age) row.cells[2].innerText = age;
            if(condition) row.cells[3].innerText = condition;
            if(treatment) row.cells[4].innerText = treatment;

            alert("Patient updated ✅");
        }

        if(btn.classList.contains("delete")){
            if(confirm("Delete this patient?")){
                row.remove();
                alert("Patient deleted 🗑️");
            }
        }
    }

    /* ================= APPOINTMENT ================= */
    if(type === "appointment"){

        if(btn.classList.contains("view")){
            alert(
                "📅 Appointment Details\n\n" +
                "ID: " + row.cells[0].innerText + "\n" +
                "Patient: " + row.cells[1].innerText + "\n" +
                "Doctor: " + row.cells[2].innerText + "\n" +
                "Condition: " + row.cells[3].innerText + "\n" +
                "Date: " + row.cells[4].innerText + "\n" +
                "Time: " + row.cells[5].innerText + "\n" +
                "Status: " + row.cells[6].innerText
            );
        }

        if(btn.classList.contains("edit")){
            let patient = prompt("Edit Patient:", row.cells[1].innerText);
            let doctor = prompt("Edit Doctor:", row.cells[2].innerText);
            let condition = prompt("Edit Condition:", row.cells[3].innerText);
            let date = prompt("Edit Date:", row.cells[4].innerText);
            let time = prompt("Edit Time:", row.cells[5].innerText);

            if(patient) row.cells[1].innerText = patient;
            if(doctor) row.cells[2].innerText = doctor;
            if(condition) row.cells[3].innerText = condition;
            if(date) row.cells[4].innerText = date;
            if(time) row.cells[5].innerText = time;

            alert("Appointment updated ✅");
        }

        if(btn.classList.contains("delete")){
            if(confirm("Delete this appointment?")){
                row.remove();
                alert("Appointment deleted 🗑️");
            }
        }
    }

});


// =========================
// SAVE PROFILE SETTINGS VALIDATION
// =========================
document.querySelectorAll(".btn.save")[0].addEventListener("click", function () {

    let inputs = document.querySelectorAll(".settings-form input");

    let name = inputs[0].value.trim();
    let email = inputs[1].value.trim();
    let phone = inputs[2].value.trim();

    let nameRegex = /^[A-Za-z\s]+$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phoneRegex = /^[0-9]{10}$/;

    if (name === "" || email === "" || phone === "") {
        alert("❌ Please fill all profile fields");
        return;
    }

    if (!nameRegex.test(name)) {
        alert("❌ Name should contain only alphabets");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("❌ Please enter a valid email address");
        return;
    }

    if (!phoneRegex.test(phone)) {
        alert("❌ Phone number must be exactly 10 digits");
        return;
    }

    alert("✅ Profile updated successfully!");

    // CLEAR PROFILE FORM
    inputs[0].value = "";
    inputs[1].value = "";
    inputs[2].value = "";
});


document.querySelectorAll(".btn.save")[1].addEventListener("click", function () {

    let inputs = document.querySelectorAll(".settings-form input");

    let currentPass = inputs[3].value;
    let newPass = inputs[4].value;
    let confirmPass = inputs[5].value;

    if (currentPass === "" || newPass === "" || confirmPass === "") {
        alert("❌ Please fill all password fields");
        return;
    }

    if (newPass.length < 6) {
        alert("❌ Password must be more than 6 characters");
        return;
    }

    if (newPass !== confirmPass) {
        alert("❌ Password and Confirm Password do not match");
        return;
    }

    alert("✅ Password updated successfully!");

    // CLEAR PASSWORD FORM
    inputs[3].value = "";
    inputs[4].value = "";
    inputs[5].value = "";
});


document.querySelectorAll(".btn.save")[2].addEventListener("click", function () {

    let checkboxes = document.querySelectorAll(".settings-form input[type='checkbox']");

    alert("✅ Notification settings updated!");

    // optional reset (you can remove this if not needed)
    checkboxes.forEach(cb => cb.checked = false);
});


document.querySelectorAll(".btn.save")[3].addEventListener("click", function () {

    let inputs = document.querySelectorAll(".settings-form input");
    let textarea = document.querySelector(".settings-form textarea");

    alert("✅ Clinic settings saved successfully!");

    // CLEAR CLINIC FORM
    inputs[6].value = "";
    inputs[7].value = "";
    textarea.value = "";
});