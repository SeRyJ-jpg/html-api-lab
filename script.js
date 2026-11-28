// ===================================================
// 1. Керування мультимедіа (Лабораторна робота №5)
// ===================================================
const video = document.querySelector("video");
const audio = document.querySelector("audio");

const muteVideoBtn = document.getElementById("muteVideo");
document.getElementById("playVideo").onclick = () => video.play();
document.getElementById("pauseVideo").onclick = () => video.pause();
muteVideoBtn.onclick = () => {
    video.muted = !video.muted;
    muteVideoBtn.textContent = video.muted ? "Unmute" : "Mute";
};

const muteAudioBtn = document.getElementById("muteAudio");
document.getElementById("playAudio").onclick = () => audio.play();
document.getElementById("pauseAudio").onclick = () => audio.pause();
muteAudioBtn.onclick = () => {
    audio.muted = !audio.muted;
    muteAudioBtn.textContent = audio.muted ? "Unmute" : "Mute";
};

// ===================================================
// 2. Clipboard API: Копіювання тексту
// ===================================================
document.getElementById("copyButton").onclick = () => {
    const text = document.getElementById("textToCopy").value;
    navigator.clipboard.writeText(text).then(() => {
        alert("Текст скопійовано!");
    }).catch((err) => {
        alert("Не вдалося скопіювати текст: " + err);
    });
};

// ===================================================
// 3. Geolocation API: Визначення координат
// ===================================================
const geoOutput = document.getElementById("geoOutput");

document.getElementById("geoButton").onclick = () => {
    if (!navigator.geolocation) {
        geoOutput.textContent = "Ваша геолокація: браузер не підтримує Geolocation API.";
        return;
    }

    geoOutput.textContent = "Ваша геолокація: визначення координат...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude.toFixed(6);
            const lon = position.coords.longitude.toFixed(6);
            geoOutput.textContent = `Ваша геолокація: широта ${lat}, довгота ${lon}`;
        },
        (error) => {
            geoOutput.textContent = `Ваша геолокація: не вдалося отримати координати (${error.message})`;
        }
    );
};