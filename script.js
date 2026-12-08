
"use strict";

/* =====================================
   CONFIGURACIÓN PERSONALIZABLE
===================================== */

const CONFIG = {
    babyName: "Mateo Sebastián",

    eventDate: "2027-02-21T16:00:00-06:00",
    eventEnd: "2027-02-21T20:00:00-06:00",

    eventLocation: "Jardín Pequeños Sueños, Mérida, Yucatán",

    // Número internacional sin espacios ni signo +.
    // Ejemplo de formato: 52XXXXXXXXXX
    // Vacío mientras sea una muestra.
    rsvpPhone: "",

    // Número de tu negocio.
    businessPhone: "",

    musicVolume: 0.35,
    balloonSoundVolume: 0.16,
    videoVolume: 0.75,
    carouselInterval: 4000,
    sparkleCount: 35
};

const $ = (id) => document.getElementById(id);

const welcomeScreen = $("welcomeScreen");
const videoScreen = $("videoScreen");
const mainInvitation = $("mainInvitation");

const introVideo = $("introVideo");
const welcomeVideo = $("welcomeVideo");
const music = $("backgroundMusic");
const musicButton = $("musicButton");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let invitationOpened = false;
let musicEnabled = true;
let carouselTimer = null;
let welcomePlayCount = 1;
let introPlayCount = 0;

async function startWelcomeVideo() {
    welcomeVideo.volume = CONFIG.videoVolume;
    welcomeVideo.muted = false;

    try {
        await welcomeVideo.play();
        updateWelcomeSoundButton();
    } catch (error) {
        welcomeVideo.muted = true;
        updateWelcomeSoundButton();

        try {
            await welcomeVideo.play();
        } catch (fallbackError) {
            console.info("No fue posible iniciar el video de bienvenida.");
        }
    }
}

startWelcomeVideo();

function updateWelcomeSoundButton() {
    const soundButton = $("welcomeSoundButton");
    const soundIsOn = !welcomeVideo.muted;

    soundButton.setAttribute("aria-pressed", String(soundIsOn));
    soundButton.textContent = soundIsOn
        ? "♫ Sonido activado · toca para silenciar"
        : "♫ Toca aquí para activar el sonido";
}

async function enableWelcomeSound() {
    welcomeVideo.volume = CONFIG.videoVolume;
    welcomeVideo.muted = false;

    try {
        await welcomeVideo.play();
        updateWelcomeSoundButton();
    } catch (error) {
        welcomeVideo.muted = true;
        updateWelcomeSoundButton();
        console.info("No fue posible activar el sonido del video.");
    }
}

welcomeScreen.addEventListener("pointerdown", (event) => {
    if (event.target.closest("#welcomeSoundButton") || !welcomeVideo.muted) {
        return;
    }

    enableWelcomeSound();
}, { passive: true });

$("welcomeSoundButton").addEventListener("click", async () => {
    if (!welcomeVideo.muted) {
        welcomeVideo.muted = true;
        updateWelcomeSoundButton();
        return;
    }

    await enableWelcomeSound();
});

/* =====================================
   IMÁGENES TEMPORALES

   Permite visualizar el diseño aunque
   todavía no hayas agregado tus imágenes.
===================================== */

function createPlaceholder() {

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="600" height="600"
             viewBox="0 0 600 600">

            <defs>
                <linearGradient id="bg" x2="1" y2="1">
                    <stop stop-color="#c5e4fa"/>
                    <stop offset="1" stop-color="#fff5df"/>
                </linearGradient>
            </defs>

            <rect width="600" height="600"
                  fill="url(#bg)"/>

            <g fill="#ffffff" opacity=".8">
                <ellipse cx="150" cy="140" rx="85" ry="35"/>
                <circle cx="130" cy="115" r="42"/>
                <circle cx="175" cy="120" r="36"/>

                <ellipse cx="480" cy="430" rx="85" ry="35"/>
                <circle cx="460" cy="405" r="42"/>
                <circle cx="505" cy="410" r="36"/>
            </g>

            <g fill="#d6b16a" font-size="40">
                <text x="80" y="280">✦</text>
                <text x="460" y="160">✦</text>
                <text x="470" y="330">✧</text>
                <text x="150" y="480">✧</text>
            </g>

            <text x="300" y="320"
                  font-family="Georgia"
                  font-size="190"
                  font-weight="bold"
                  text-anchor="middle"
                  fill="#83b9e1"
                  stroke="#ffffff"
                  stroke-width="3">1</text>

            <text x="300" y="380"
                  font-family="Arial"
                  font-size="20"
                  letter-spacing="5"
                  text-anchor="middle"
                  fill="#365775">MI PRIMER AÑITO</text>

            <text x="300" y="550"
                  font-family="Arial"
                  font-size="14"
                  text-anchor="middle"
                  fill="#7692aa">ESPACIO PARA TU IMAGEN</text>

        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8,"
        + encodeURIComponent(svg);
}

const placeholder = createPlaceholder();

document.querySelectorAll("img[data-fallback]")
    .forEach((img) => {

        function replaceImage() {
            img.src = placeholder;
        }

        img.addEventListener(
            "error",
            replaceImage,
            { once: true }
        );

        if (img.complete && img.naturalWidth === 0) {
            replaceImage();
        }
    });

/* =====================================
   BRILLITOS FLOTANTES
===================================== */

function createSparkles() {

    if (reducedMotion) return;

    const container = $("sparkles");
    const symbols = ["✦", "✧", "⋆", "•"];

    const colors = [
        "#ffffff",
        "#f3d58c",
        "#fff2bd",
        "#b1d9fa"
    ];

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < CONFIG.sparkleCount; i++) {

        const sparkle = document.createElement("span");

        sparkle.className = "sparkle";

        sparkle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.left =
            `${Math.random() * 100}%`;

        sparkle.style.fontSize =
            `${6 + Math.random() * 14}px`;

        sparkle.style.animationDuration =
            `${7 + Math.random() * 10}s`;

        sparkle.style.animationDelay =
            `${-Math.random() * 15}s`;

        sparkle.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        fragment.appendChild(sparkle);
    }

    container.appendChild(fragment);
}

createSparkles();

/* =====================================
   MÚSICA
===================================== */

music.volume = CONFIG.musicVolume;

function updateMusicButton() {

    const playing = !music.paused;

    musicButton.classList.toggle("playing", playing);

    musicButton.textContent = playing ? "♫" : "♪";

    musicButton.setAttribute(
        "aria-pressed",
        String(playing)
    );

    musicButton.setAttribute(
        "aria-label",
        playing ? "Pausar música" : "Reproducir música"
    );
}

async function playMusic() {

    if (!musicEnabled) return;

    try {
        await music.play();
    } catch (error) {
        console.info(
            "Música pendiente de interacción o archivo no disponible."
        );
    }

    updateMusicButton();
}

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);

musicButton.addEventListener("click", () => {

    if (music.paused) {
        musicEnabled = true;
        playMusic();
    } else {
        musicEnabled = false;
        music.pause();
    }

    updateMusicButton();
});

/* =====================================
   GLOBOS SORPRESA
===================================== */

const balloonField = $("balloonField");
const balloonColors = [
    { color: "#b9dcf4", shade: "#75a9d0" },
    { color: "#fff2d6", shade: "#ddc28f" },
    { color: "#e5c77f", shade: "#b48a45" },
    { color: "#d8ebfa", shade: "#9bbdd7" },
    { color: "#fff8eb", shade: "#e6d3ad" }
];
const burstSymbols = ["✦", "✧", "⋆", "•", "▰"];
const burstColors = ["#b9dcf4", "#fff0c8", "#e5c77f", "#f4c9d4", "#ffffff"];
const balloonClearance = 12;
const activeBalloonTimers = new Set();
let balloonAudioContext = null;
let balloonResizeTimer = null;

function scheduleBalloon(callback, delay) {
    const timer = window.setTimeout(() => {
        activeBalloonTimers.delete(timer);
        callback();
    }, delay);
    activeBalloonTimers.add(timer);
    return timer;
}

function overlapsProtectedContent(rect) {
    const fieldBounds = balloonField.getBoundingClientRect();
    const protectedElements = mainInvitation.querySelectorAll(
        "p, h1, h2, h3, span, strong, label, button, a, input, select, img"
    );

    return Array.from(protectedElements).some((element) => {
        const bounds = element.getBoundingClientRect();
        const style = window.getComputedStyle(element);

        if (
            style.display === "none" ||
            style.visibility === "hidden" ||
            bounds.width === 0 ||
            bounds.height === 0 ||
            bounds.bottom <= 0 ||
            bounds.top >= window.innerHeight
        ) return false;

        const protectedRect = {
            left: bounds.left - fieldBounds.left,
            right: bounds.right - fieldBounds.left,
            top: bounds.top - fieldBounds.top,
            bottom: bounds.bottom - fieldBounds.top
        };

        return rect.left < protectedRect.right + balloonClearance &&
            rect.right > protectedRect.left - balloonClearance &&
            rect.top < protectedRect.bottom + balloonClearance &&
            rect.bottom > protectedRect.top - balloonClearance;
    });
}

function findBalloonPosition(size) {
    const fieldWidth = balloonField.clientWidth;
    const fieldHeight = balloonField.clientHeight;

    if (fieldWidth < size + 12 || fieldHeight < size + 60) return null;

    for (let attempt = 0; attempt < 120; attempt++) {
        const left = 6 + Math.random() * (fieldWidth - size - 12);
        const top = 12 + Math.random() * (fieldHeight - size - 52);
        const candidate = {
            left,
            right: left + size,
            top,
            bottom: top + size * 1.28 + 35
        };

        if (
            !overlapsProtectedContent(candidate) &&
            !Array.from(balloonField.querySelectorAll(".surprise-balloon"))
                .some((balloon) => {
                    const bounds = balloon.getBoundingClientRect();
                    const fieldBounds = balloonField.getBoundingClientRect();
                    const existing = {
                        left: bounds.left - fieldBounds.left,
                        right: bounds.right - fieldBounds.left,
                        top: bounds.top - fieldBounds.top,
                        bottom: bounds.bottom - fieldBounds.top + 36
                    };

                    return candidate.left < existing.right + balloonClearance &&
                        candidate.right > existing.left - balloonClearance &&
                        candidate.top < existing.bottom + balloonClearance &&
                        candidate.bottom > existing.top - balloonClearance;
                })
        ) return { left, top };
    }

    return null;
}

function playBalloonPop() {
    if (!musicEnabled || !window.AudioContext && !window.webkitAudioContext) return;

    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        balloonAudioContext ||= new AudioContextClass();

        if (balloonAudioContext.state === "suspended") {
            balloonAudioContext.resume().catch(() => {
                console.info("El sonido del globo está bloqueado por el navegador.");
            });
        }

        const oscillator = balloonAudioContext.createOscillator();
        const gain = balloonAudioContext.createGain();
        const now = balloonAudioContext.currentTime;

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(360, now);
        oscillator.frequency.exponentialRampToValueAtTime(115, now + 0.12);
        gain.gain.setValueAtTime(
            CONFIG.balloonSoundVolume * CONFIG.musicVolume,
            now
        );
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        oscillator.connect(gain);
        gain.connect(balloonAudioContext.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.15);
    } catch (error) {
        console.info("No fue posible reproducir el sonido del globo.");
    }
}

function createBalloonBurst(x, y) {
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < 16; index++) {
        const particle = document.createElement("span");
        const angle = Math.random() * Math.PI * 2;
        const distance = 24 + Math.random() * 65;

        particle.className = "balloon-particle";
        particle.setAttribute("aria-hidden", "true");
        particle.textContent =
            burstSymbols[Math.floor(Math.random() * burstSymbols.length)];
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
        particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
        particle.style.setProperty(
            "--burst-rotation",
            `${Math.random() * 240 - 120}deg`
        );
        particle.style.setProperty(
            "--particle-size",
            `${8 + Math.random() * 10}px`
        );
        particle.style.setProperty(
            "--particle-color",
            burstColors[Math.floor(Math.random() * burstColors.length)]
        );
        fragment.appendChild(particle);
    }

    balloonField.appendChild(fragment);
    scheduleBalloon(() => {
        balloonField.querySelectorAll(".balloon-particle").forEach((particle) => {
            particle.remove();
        });
    }, 1000);
}

function createBalloon() {
    if (
        mainInvitation.hidden ||
        document.hidden ||
        balloonField.querySelectorAll(".surprise-balloon").length >= 3
    ) return;

    const size = 42 + Math.random() * 27;
    const position = findBalloonPosition(size);

    if (!position) {
        scheduleBalloon(createBalloon, 1800);
        return;
    }

    const palette = balloonColors[
        Math.floor(Math.random() * balloonColors.length)
    ];
    const balloon = document.createElement("button");

    balloon.type = "button";
    balloon.className = "surprise-balloon";
    balloon.setAttribute("aria-label", "Reventar globo");
    balloon.style.left = `${position.left}px`;
    balloon.style.top = `${position.top}px`;
    balloon.style.width = `${size}px`;
    balloon.style.height = `${size * 1.28}px`;
    balloon.style.setProperty("--balloon-color", palette.color);
    balloon.style.setProperty("--balloon-shade", palette.shade);
    balloon.style.setProperty("--float-duration", `${4 + Math.random() * 3}s`);
    balloon.style.setProperty("--sway", `${Math.random() * 15 - 7.5}px`);

    const string = document.createElement("span");
    string.className = "balloon-string";
    string.setAttribute("aria-hidden", "true");
    balloon.appendChild(string);

    balloon.addEventListener("click", () => {
        if (!balloon.isConnected) return;

        const bounds = balloon.getBoundingClientRect();
        const fieldBounds = balloonField.getBoundingClientRect();

        playBalloonPop();
        createBalloonBurst(
            bounds.left - fieldBounds.left + bounds.width / 2,
            bounds.top - fieldBounds.top + bounds.height / 2
        );
        balloon.remove();

        scheduleBalloon(createBalloon, 2200 + Math.random() * 1400);
    }, { once: true });

    balloonField.appendChild(balloon);
}

function startBalloons() {
    if (mainInvitation.hidden || document.hidden) return;

    createBalloon();
    scheduleBalloon(createBalloon, 1100);
}

function clearBalloons() {
    activeBalloonTimers.forEach((timer) => window.clearTimeout(timer));
    activeBalloonTimers.clear();
    balloonField.replaceChildren();
}

window.addEventListener("resize", () => {
    window.clearTimeout(balloonResizeTimer);
    balloonResizeTimer = window.setTimeout(() => {
        if (!mainInvitation.hidden) {
            clearBalloons();
            startBalloons();
        }
    }, 180);
});

/* =====================================
   PORTADA Y VIDEO DE BIENVENIDA
===================================== */

function openIntroVideo() {
    if (invitationOpened) return;

    invitationOpened = true;
    welcomeVideo.pause();
    welcomeVideo.currentTime = 0;
    welcomeScreen.hidden = true;
    videoScreen.hidden = false;
    window.scrollTo(0, 0);
    introVideo.volume = CONFIG.videoVolume;
    music.muted = true;
    playMusic();

    introPlayCount = 1;
    introVideo.currentTime = 0;
    introVideo.play().catch((error) => {
        console.info("Video no disponible.");
        showInvitation();
    });
}

$("openInvitation").addEventListener("click", openIntroVideo);

welcomeVideo.addEventListener("ended", () => {
    if (invitationOpened) return;

    if (welcomePlayCount < 2) {
        welcomePlayCount += 1;
        welcomeVideo.currentTime = 0;
        startWelcomeVideo();
        return;
    }

    openIntroVideo();
});

function showInvitation() {

    if (!mainInvitation.hidden) return;

    introVideo.pause();

    videoScreen.hidden = true;
    welcomeScreen.hidden = true;

    mainInvitation.hidden = false;

    music.muted = false;

    playMusic();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    initializeReveal();
    startCarousel();
    startBalloons();
    updateCountdown();
}

introVideo.addEventListener("ended", () => {
    if (introPlayCount < 2) {
        introPlayCount += 1;
        introVideo.currentTime = 0;
        introVideo.play().catch((error) => {
            console.info("No fue posible repetir el video de introducción.");
            showInvitation();
        });
        return;
    }

    showInvitation();
});

introVideo.addEventListener("error", () => {

    if (invitationOpened) {
        showInvitation();
    }
});

$("skipVideo").addEventListener(
    "click",
    showInvitation
);

/* =====================================
   CUENTA REGRESIVA
===================================== */

const targetDate = new Date(CONFIG.eventDate).getTime();

function updateCountdown() {

    const difference = Math.max(
        0,
        targetDate - Date.now()
    );

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    $("days").textContent =
        String(days).padStart(2, "0");

    $("hours").textContent =
        String(hours).padStart(2, "0");

    $("minutes").textContent =
        String(minutes).padStart(2, "0");

    $("seconds").textContent =
        String(seconds).padStart(2, "0");

    if (difference === 0) {

        $("countdownMessage").textContent =
            "¡Llegó el gran día!";
    }
}

updateCountdown();

setInterval(updateCountdown, 1000);

/* =====================================
   CARRUSEL DE FOTOGRAFÍAS
===================================== */

const track = $("carouselTrack");

const slides = Array.from(
    track.querySelectorAll(".slide")
);

const dotsContainer = $("carouselDots");

let currentSlide = 0;

slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.className = "carousel-dot";

    dot.setAttribute(
        "aria-label",
        `Ver fotografía ${index + 1}`
    );

    dot.addEventListener("click", () => {
        goToSlide(index);
        restartCarousel();
    });

    dotsContainer.appendChild(dot);
});

function goToSlide(index) {

    currentSlide =
        (index + slides.length) % slides.length;

    track.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    Array.from(dotsContainer.children)
        .forEach((dot, i) => {

            const active = i === currentSlide;

            dot.classList.toggle("active", active);

            dot.setAttribute(
                "aria-current",
                String(active)
            );
        });
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function previousSlide() {
    goToSlide(currentSlide - 1);
}

function stopCarousel() {

    clearInterval(carouselTimer);

    carouselTimer = null;
}

function startCarousel() {

    stopCarousel();

    if (
        reducedMotion ||
        mainInvitation.hidden ||
        document.hidden
    ) return;

    carouselTimer = setInterval(
        nextSlide,
        CONFIG.carouselInterval
    );
}

function restartCarousel() {
    stopCarousel();
    startCarousel();
}

$("nextSlide").addEventListener("click", () => {
    nextSlide();
    restartCarousel();
});

$("prevSlide").addEventListener("click", () => {
    previousSlide();
    restartCarousel();
});

/* DESLIZAMIENTO CON EL DEDO */

let touchStartX = 0;
let touchStartY = 0;

const carousel = $("carousel");

carousel.addEventListener("touchstart", (event) => {

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;

    stopCarousel();

}, { passive: true });

carousel.addEventListener("touchend", (event) => {

    const distanceX =
        touchStartX - event.changedTouches[0].clientX;

    const distanceY =
        touchStartY - event.changedTouches[0].clientY;

    if (
        Math.abs(distanceX) > 45 &&
        Math.abs(distanceX) > Math.abs(distanceY)
    ) {

        if (distanceX > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }

    startCarousel();

}, { passive: true });

carousel.addEventListener("touchcancel", startCarousel);

carousel.addEventListener("mouseenter", stopCarousel);
carousel.addEventListener("mouseleave", startCarousel);

carousel.addEventListener("focusin", stopCarousel);

carousel.addEventListener("focusout", (event) => {

    if (!carousel.contains(event.relatedTarget)) {
        startCarousel();
    }
});

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
        stopCarousel();
        clearBalloons();
    } else {
        startCarousel();
        startBalloons();
    }
});

goToSlide(0);

/* =====================================
   ANIMACIONES AL HACER SCROLL
===================================== */

function initializeReveal() {

    const sections =
        document.querySelectorAll(".reveal");

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        sections.forEach((section) => {
            section.classList.add("visible");
        });

        return;
    }

    document.body.classList.add("js-ready");

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    sections.forEach((section) => {
        observer.observe(section);
    });
}

/* =====================================
   CONFIRMACIÓN POR WHATSAPP
===================================== */

const attendance = $("attendance");

attendance.addEventListener("change", () => {

    $("guestCountGroup").hidden =
        attendance.value === "no";
});

function openWhatsApp(phone, message) {

    const url =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );
}

$("rsvpForm").addEventListener("submit", (event) => {

    event.preventDefault();

    const name = $("guestName").value.trim();

    if (!name) {

        $("guestName").focus();

        $("rsvpMessage").textContent =
            "Por favor, escribe tu nombre.";

        return;
    }

    const willAttend = attendance.value === "yes";

    const guests = $("guestCount").value;

    const message = willAttend
        ? `¡Hola! Soy ${name}. 🎈\n\n`
          + `Confirmo mi asistencia al primer añito de `
          + `${CONFIG.babyName}.\n`
          + `Número de asistentes: ${guests}.\n\n`
          + `¡Muchas gracias por la invitación! 💙`

        : `¡Hola! Soy ${name}.\n\n`
          + `Muchas gracias por invitarme al cumpleaños de `
          + `${CONFIG.babyName}. `
          + `En esta ocasión no podré asistir. `
          + `¡Les deseo una hermosa celebración! 💙`;

    if (!CONFIG.rsvpPhone) {

        $("rsvpMessage").textContent =
            "Esta es una invitación de muestra. "
            + "Tu confirmación no ha sido enviada.";

        return;
    }

    openWhatsApp(CONFIG.rsvpPhone, message);

    $("rsvpMessage").textContent =
        "Completa el envío de tu mensaje en WhatsApp.";
});

/* =====================================
   CONTACTO DE TU MARCA
===================================== */

$("contactButton").addEventListener("click", () => {

    const message =
        "¡Hola! Me interesa una invitación digital "
        + "personalizada. ¿Me puedes compartir información?";

    if (!CONFIG.businessPhone) {

        alert(
            "Invitación de muestra. "
            + "El número de contacto aún no está configurado."
        );

        return;
    }

    openWhatsApp(CONFIG.businessPhone, message);
});
