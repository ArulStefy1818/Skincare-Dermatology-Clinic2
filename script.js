// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // Regular Expressions
    const namePattern = /^[A-Za-z ]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    // Subject Validation Pattern (Only letters and spaces)
const subjectPattern = /^[A-Za-z ]+$/;

    // Empty Check
    if(name=="" || email=="" || phone=="" || subject=="" || message==""){
        alert("Please fill in all the fields.");
        return;
    }

    // Name Validation
    if(!namePattern.test(name)){
        alert("Name should contain only alphabets.");
        document.getElementById("name").focus();
        return;
    }

    // Email Validation
    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        document.getElementById("email").focus();
        return;
    }

    // Phone Validation
    if(!phonePattern.test(phone)){
        alert("Phone number must contain exactly 10 digits.");
        document.getElementById("phone").focus();
        return;
    }

    // Subject Validation
    if(!subjectPattern.test(subject)){
        alert("Subject should contain only letters");
        document.getElementById("subject").focus();
        return;
    }

    // Message Validation
    if(message.length < 10){
        alert("Please enter at least 10 characters in your message.");
        document.getElementById("message").focus();
        return;
    }

    // Success
    alert("Message sent successfully!");

    document.getElementById("contactForm").reset();

    // Redirect to 404 page
    window.location.href = "404.html";

});

window.addEventListener("load", function () {

    const loader = document.getElementById("preloader");

    setTimeout(() => {
        loader.classList.add("hide");

        setTimeout(() => {
            loader.style.display = "none";
        }, 600);

    }, 2000); // loading time
});