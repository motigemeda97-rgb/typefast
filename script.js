
const passages = [
    "The best way to become a great developer is to build something every day. Practice, patience, and consistency turn small steps into extraordinary results.",

    "Programming is not about writing thousands of lines of code. It is about solving problems and creating useful solutions for people.",

    "Success comes from learning new things, making mistakes, and improving every single day. Never stop exploring the world of technology."
];

const passageElement = document.getElementById("passage");
const input = document.getElementById("input");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const timerElement = document.getElementById("timer");
const durationSelect = document.getElementById("duration");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const retryBtn = document.getElementById("retryBtn");

const result = document.getElementById("result");
const resultText = document.getElementById("resultText");

let currentPassage = "";
let timeLeft = 60;
let timer = null;
let startTime = null;
let isRunning = false;
let isFinished = false;

function selectPassage() {
    return passages[Math.floor(Math.random() * passages.length)];
}

function displayPassage() {
    passageElement.innerHTML = "";

    currentPassage.split("").forEach((character, index) => {
        const span = document.createElement("span");

        span.textContent = character;

        if (index === 0) {
            span.classList.add("current");
        }

        passageElement.appendChild(span);
    });
}

function startTest() {
    clearInterval(timer);

    currentPassage = selectPassage();
    timeLeft = Number(durationSelect.value);

    startTime = null;
    isRunning = false;
    isFinished = false;

    input.value = "";
    input.disabled = false;

    timerElement.textContent = timeLeft;
    wpmElement.textContent = "0";
    accuracyElement.textContent = "100%";

    result.classList.add("hidden");

    displayPassage();

    input.focus();

    startBtn.textContent = "Restart Test";
}

function finishTest() {
    clearInterval(timer);

    isRunning = false;
    isFinished = true;

    input.disabled = true;

    const correct = countCorrectCharacters();
    const elapsed = Math.max(1, (Date.now() - startTime) / 60000);
    const finalWpm = Math.round((correct / 5) / elapsed);

    resultText.textContent =
        `Your typing speed: ${finalWpm} WPM | Accuracy: ${accuracyElement.textContent}`;

    result.classList.remove("hidden");
}

function countCorrectCharacters() {
    let correct = 0;

    for (let i = 0; i < input.value.length; i++) {
        if (input.value[i] === currentPassage[i]) {
            correct++;
        }
    }

    return correct;
}

function updateStats() {
    const typed = input.value;
    const correct = countCorrectCharacters();

    const accuracy = typed.length
        ? Math.round((correct / typed.length) * 100)
        : 100;

    const elapsedMinutes = Math.max(
        (Date.now() - startTime) / 60000,
        1 / 60
    );

    const wpm = Math.round((correct / 5) / elapsedMinutes);

    wpmElement.textContent = wpm;
    accuracyElement.textContent = accuracy + "%";
}

function updatePassage() {
    const spans = passageElement.querySelectorAll("span");

    spans.forEach((span, index) => {
        span.classList.remove("correct", "incorrect", "current");

        if (index < input.value.length) {
            if (input.value[index] === currentPassage[index]) {
                span.classList.add("correct");
            } else {
                span.classList.add("incorrect");
            }
        } else if (index === input.value.length) {
            span.classList.add("current");
        }
    });
}

input.addEventListener("input", () => {
    if (isFinished) return;

    if (!isRunning && input.value.length > 0) {
        isRunning = true;
        startTime = Date.now();

        timer = setInterval(() => {
            timeLeft--;

            timerElement.textContent = timeLeft;

            if (timeLeft <= 0) {
                finishTest();
            }
        }, 1000);
    }

    updatePassage();
    updateStats();

    if (input.value.length === currentPassage.length) {
        finishTest();
    }
});

startBtn.addEventListener("click", startTest);
retryBtn.addEventListener("click", startTest);

resetBtn.addEventListener("click", () => {
    clearInterval(timer);

    isRunning = false;
    isFinished = false;
    startTime = null;

    input.value = "";
    input.disabled = true;

    timeLeft = Number(durationSelect.value);

    timerElement.textContent = timeLeft;
    wpmElement.textContent = "0";
    accuracyElement.textContent = "100%";

    result.classList.add("hidden");

    passageElement.innerHTML =
        "Click Start Test to begin your typing challenge.";

    startBtn.textContent = "Start Test";
});

durationSelect.addEventListener("change", () => {
    if (!isRunning) {
        timeLeft = Number(durationSelect.value);
        timerElement.textContent = timeLeft;
    }
});

passageElement.textContent =
    "Click Start Test to begin your typing challenge.";
