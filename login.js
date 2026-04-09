let generatedOTP = "";

function sendOTP() {
    let phone = document.getElementById("phone").value;

    if (phone.length < 10) {
        alert("Enter valid phone number");
        return;
    }

    // Generate fake OTP
    generatedOTP = Math.floor(1000 + Math.random() * 9000);
    alert("Your OTP is: " + generatedOTP);

    document.getElementById("otpSection").style.display = "block";
}

function verifyOTP() {
    let userOTP = document.getElementById("otp").value;

    if (userOTP == generatedOTP) {
        alert("Login Successful ✅");

        // Save login state
        localStorage.setItem("userLoggedIn", true);

        window.location.href = "index.html";
    } else {
        alert("Wrong OTP ❌");
    }
}