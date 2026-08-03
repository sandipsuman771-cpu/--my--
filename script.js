const PASSWORD = "MAGGI READY";

const passwordInput = document.getElementById("password");
const loginSection = document.getElementById("loginSection");
const videoSection = document.getElementById("videoSection");
const error = document.getElementById("error");
const video = document.getElementById("videoPlayer");

function unlockVideo() {
    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === PASSWORD) {
        loginSection.style.display = "none";
        videoSection.style.display = "block";
        error.textContent = "";

        if (!video.src || !video.src.endsWith("13720.mp4")) {
            video.src = "13720.mp4";
        }

        video.muted = false;
        video.volume = 1;
        video.load();
        video.play().catch(() => {});
    } else {
        error.textContent = "❌ Wrong Password!";
        passwordInput.value = "";
        passwordInput.focus();
    }
}

passwordInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        unlockVideo();
    }
});

document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

document.addEventListener("keydown", function (e) {
    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) ||
        (e.ctrlKey && e.key.toUpperCase() === "U")
    ) {
        e.preventDefault();
    }
});
