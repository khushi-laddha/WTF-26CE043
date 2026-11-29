const form = document.getElementById("registrationForm");
const dobInput = document.getElementById("dob");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dobInput.max = year + "-" + month + "-" + day;

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = document.getElementById("message");
    message.style.color = "red";

    // Read values and trim unnecessary spaces
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const dob = document.getElementById("dob").value;
    const department = document.getElementById("department").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const report = document.getElementById("medicalReport").files[0];
    const gender = document.querySelector('input[name="gender"]:checked');
    const termsAccepted = document.getElementById("terms").checked;

    // Regular expressions
    const namePattern = /^[A-Za-z ]{2,40}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[0-9]{10}$/;
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[@#$%&*!]).{8,}$/;

    // Mandatory field validation
    if (!name || !email || !mobile || !dob || !department ||
        !password || !confirmPassword || !gender || !termsAccepted) {
        message.textContent = "Please complete all mandatory fields.";
        return;
    }

    if (!namePattern.test(name)) {
        message.textContent = "Name must contain only letters and spaces (2 to 40 characters).";
        return;
    }

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (!mobilePattern.test(mobile)) {
        message.textContent = "Mobile number must contain exactly 10 digits.";
        return;
    }

    const birthDate = new Date(dob + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(birthDate.getTime()) || birthDate >= today) {
        message.textContent = "Date of birth must be a valid past date.";
        return;
    }

    if (!passwordPattern.test(password)) {
        message.textContent =
            "Password must have at least 8 characters, a letter, a number and one special character (@#$%&*!).";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Password and confirm password do not match.";
        return;
    }

    // Optional file upload validation
    if (report) {
        const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
        if (!allowedTypes.includes(report.type)) {
            message.textContent = "Only PDF, JPG and PNG files are allowed.";
            return;
        }
    }

    message.style.color = "green";
    message.textContent = "Registration successful for " + name + ".";
});
