const PASSWORD = "MAGGI READY";

// Elements
const passwordInput = document.getElementById("password");
const loginSection = document.getElementById("loginSection");
const videoSection = document.getElementById("videoSection");
const error = document.getElementById("error");
const video = document.querySelector("video");
const toggleButton = document.getElementById("togglePassword");

// Unlock Function
function unlockVideo() {

    const enteredPassword = passwordInput.value;

    if (enteredPassword === PASSWORD) {

        loginSection.style.display = "none";
        videoSection.style.display = "block";

        error.textContent = "";

        if (video) {
            video.play().catch(() => {});
        }

    } else {

        error.textContent = "❌ Wrong Password!";
        passwordInput.focus();

    }

}

// Enter Key Support
passwordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        unlockVideo();
    }

});

// Show / Hide Password
if (toggleButton) {

    toggleButton.addEventListener("click", function() {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            toggleButton.textContent = "Hide Password";

        } else {

            passwordInput.type = "password";
            toggleButton.textContent = "Show Password";

        }

    });

}

// Allow Right Click
document.oncontextmenu = function () {
    return true;
};

// Copy / Paste / Cut Allowed
passwordInput.addEventListener("copy", function(){});
passwordInput.addEventListener("paste", function(){});
passwordInput.addEventListener("cut", function(){});

// Focus Automatically
window.onload = function() {
    passwordInput.focus();
};
