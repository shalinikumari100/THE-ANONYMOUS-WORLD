
// ====================================
// THE ANONYMOUS WORLD
// ====================================


// 1. SELECT HTML ELEMENTS

const welcomePage = document.getElementById("welcomePage");
const worldPage = document.getElementById("worldPage");

const welcomeForm = document.getElementById("welcomeForm");
const visitorName = document.getElementById("visitorName");

const captchaQuestion = document.getElementById("captchaQuestion");
const captchaAnswer = document.getElementById("captchaAnswer");

const welcomeError = document.getElementById("welcomeError");
const visitorGreeting = document.getElementById("visitorGreeting");

const letterSpace = document.getElementById("letterSpace");

const readModal = document.getElementById("readModal");
const writeModal = document.getElementById("writeModal");

const letterText = document.getElementById("letterText");
const letterSender = document.getElementById("letterSender");

const messageInput = document.getElementById("messageInput");
const senderInput = document.getElementById("senderInput");

const writeError = document.getElementById("writeError");


// 2. CREATE MATH CAPTCHA

let correctAnswer;

function generateCaptcha() {

    const number1 = Math.floor(Math.random() * 8) + 1;
    const number2 = Math.floor(Math.random() * 8) + 1;

    correctAnswer = number1 + number2;

    captchaQuestion.textContent =
        `What is ${number1} + ${number2}?`;

}

generateCaptcha();


// 3. SAMPLE LETTERS

const sampleLetters = [

    {
        text: "I don't know who will read this, but I hope you are having a beautiful day. Even if things feel difficult right now, please remember that you deserve happiness.",
        sender: "A stranger"
    },

    {
        text: "Sometimes I wish I could sit with someone and talk about everything without worrying about being judged. If you feel the same, I hope you find your person someday.",
        sender: "Someone somewhere"
    },

    {
        text: "Dear stranger, please don't give up on the dreams you once had. You are allowed to take your time. You are allowed to start again.",
        sender: "An anonymous soul"
    },

    {
        text: "I wonder how many people are looking at the same stars tonight. Maybe we are not as far apart as we think.",
        sender: "A quiet heart"
    },

    {
        text: "If nobody has told you today, I am proud of you for making it this far. Take a breath. You are doing better than you think.",
        sender: "Someone who cares"
    },

    {
        text: "I hope someday you look back at your life and smile because everything you were worried about eventually found its place.",
        sender: "A stranger"
    }

];


// 4. GET SAVED LETTERS

function getLetters() {

    const savedLetters = localStorage.getItem("anonymousLetters");

    if (savedLetters) {

        try {
            const parsedLetters = JSON.parse(savedLetters);

            if (Array.isArray(parsedLetters)) {
                return [...sampleLetters, ...parsedLetters];
            }

        } catch (error) {

            console.error("Could not read saved letters.", error);

        }

    }

    return [...sampleLetters];

}


// 5. ENTER THE WORLD

welcomeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = visitorName.value.trim();
    const answer = Number(captchaAnswer.value);

    if (name.length === 0) {

        welcomeError.textContent = "Please enter a nickname.";

        return;

    }

    if (answer !== correctAnswer) {

        welcomeError.textContent = "Oops! Wrong answer. Try again.";

        generateCaptcha();

        captchaAnswer.value = "";

        return;

    }

    welcomeError.textContent = "";

    visitorGreeting.textContent = `Welcome, ${name}. ♡`;

    welcomePage.classList.add("hidden");

    worldPage.classList.remove("hidden");

    createEnvelopes();

});


// 6. CREATE FLOATING ENVELOPES

function createEnvelopes() {

    letterSpace.innerHTML = "";

    const letters = getLetters();

    letters.forEach(function(letter, index) {

        const envelope = document.createElement("button");

        envelope.className = "envelope";

        envelope.type = "button";

        envelope.textContent = "✉";

        envelope.setAttribute(
            "aria-label",
            "Open letter " + (index + 1)
        );

        // Random positions

        const x = Math.random() * 85 + 5;
        const y = Math.random() * 75 + 5;

        const size = Math.random() * 15 + 25;

        const duration = Math.random() * 4 + 4;

        const delay = Math.random() * -5;

        envelope.style.setProperty("--x", x + "%");
        envelope.style.setProperty("--y", y + "%");

        envelope.style.setProperty("--size", size + "px");

        envelope.style.setProperty(
            "--duration",
            duration + "s"
        );

        envelope.style.setProperty(
            "--delay",
            delay + "s"
        );

        // Open selected letter

        envelope.addEventListener("click", function() {

            openLetter(letter);

        });

        letterSpace.appendChild(envelope);

    });

}


// 7. OPEN A LETTER

function openLetter(letter) {

    letterText.textContent = letter.text;

    letterSender.textContent = "— " + letter.sender;

    readModal.classList.remove("hidden");

}


// 8. CLOSE READ LETTER

document.getElementById("closeRead").addEventListener(
    "click",
    function() {

        readModal.classList.add("hidden");

    }
);


// 9. OPEN WRITE LETTER

document.getElementById("writeButton").addEventListener(
    "click",
    function() {

        writeModal.classList.remove("hidden");

        writeError.textContent = "";

    }
);


// 10. CLOSE WRITE LETTER

document.getElementById("closeWrite").addEventListener(
    "click",
    function() {

        writeModal.classList.add("hidden");

    }
);


// 11. SEND A LETTER

document.getElementById("sendButton").addEventListener(
    "click",
    function() {

        const message = messageInput.value.trim();

        const sender =
            senderInput.value.trim() || "A stranger";

        if (message.length < 5) {

            writeError.textContent =
                "Please write a little more before sending.";

            return;

        }

        // Create the new letter

        const newLetter = {

            text: message,

            sender: sender,

            date: new Date().toISOString()

        };


        // Save letter in browser storage

        let savedLetters = [];

        try {

            const stored = localStorage.getItem("anonymousLetters");

            savedLetters = stored ? JSON.parse(stored) : [];

            if (!Array.isArray(savedLetters)) {
                savedLetters = [];
            }

        } catch (error) {

            console.error("Could not load letters.", error);

            writeError.textContent =
                "Could not load saved letters.";

            return;

        }


        savedLetters.push(newLetter);


        try {

            localStorage.setItem(
                "anonymousLetters",
                JSON.stringify(savedLetters)
            );

        } catch (error) {

            console.error("Could not save letter.", error);

            writeError.textContent =
                "Could not save your letter. Please try again.";

            return;

        }


        // Clear writing area

        messageInput.value = "";

        senderInput.value = "";


        // Close writing page

        writeModal.classList.add("hidden");


        // Refresh floating envelopes

        createEnvelopes();


        alert("Your letter has entered the world. ♡");

    }
);


// 12. CLOSE MODALS BY CLICKING OUTSIDE

readModal.addEventListener("click", function(event) {

    if (event.target === readModal) {

        readModal.classList.add("hidden");

    }

});

writeModal.addEventListener("click", function(event) {

    if (event.target === writeModal) {

        writeModal.classList.add("hidden");

    }

});


// ====================================
// END OF THE ANONYMOUS WORLD
// ====================================
