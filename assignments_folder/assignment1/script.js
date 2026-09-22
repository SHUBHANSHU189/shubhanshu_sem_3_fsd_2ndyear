const questions = [
    {
        question: "Which data structure follows the LIFO principle?",
        options: [
            "Queue",
            "Stack",
            "Array",
            "Linked List"
        ],
        answer: 1
    },

    {
        question: "Which programming language is commonly used for data science and machine learning?",
        options: [
            "HTML",
            "Python",
            "CSS",
            "XML"
        ],
        answer: 1
    },

    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Processing Utility",
            "Central Program Unit",
            "Computer Program Unit"
        ],
        answer: 0
    },

    {
        question: "Which SQL command is used to retrieve data from a database?",
        options: [
            "INSERT",
            "UPDATE",
            "SELECT",
            "DELETE"
        ],
        answer: 2
    },

    {
        question: "Which of the following is an example of supervised learning?",
        options: [
            "Linear Regression",
            "K-Means Clustering",
            "PCA",
            "Apriori Algorithm"
        ],
        answer: 0
    },

    {
        question: "What is the main purpose of an operating system?",
        options: [
            "Create websites",
            "Manage computer hardware and software",
            "Write only Python programs",
            "Design databases"
        ],
        answer: 1
    },

    {
        question: "Which data structure follows the FIFO principle?",
        options: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],
        answer: 1
    },

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which algorithm is commonly used to find the shortest path in a graph?",
        options: [
            "Bubble Sort",
            "Dijkstra's Algorithm",
            "Binary Search",
            "Selection Sort"
        ],
        answer: 1
    },

    {
        question: "Which Python library is widely used for numerical computing?",
        options: [
            "NumPy",
            "Flask",
            "Django",
            "BeautifulSoup"
        ],
        answer: 0
    }
];


let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


// Student details

const startButton = document.getElementById("start-btn");

startButton.addEventListener("click", () => {

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const email = document.getElementById("email").value.trim();

    const formMessage = document.getElementById("form-message");

    if (name === "" || roll === "" || email === "") {

        formMessage.textContent =
            "Please fill in all the details.";

        formMessage.style.color = "red";

        return;
    }

    document.getElementById("student-name").textContent =
        "Name: " + name;

    document.getElementById("student-roll").textContent =
        "Roll No: " + roll;

    document.getElementById("student-form").style.display = "none";

    document.getElementById("quiz-section").style.display = "block";

    showQuestion();
});


// Quiz elements

const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const nextButton =
    document.getElementById("next-btn");

const scoreElement =
    document.getElementById("score");

const questionNumber =
    document.getElementById("question-number");

const progressBar =
    document.getElementById("progress-bar");

const message =
    document.getElementById("message");


// Display question

function showQuestion() {

    selectedAnswer = null;

    message.textContent = "";

    nextButton.textContent = "Next Question";

    nextButton.disabled = true;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent =
        `Score: ${score}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent =
        current.question;

    optionsElement.innerHTML = "";


    current.options.forEach((option, index) => {

        const button =
            document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.addEventListener("click", () => {

            selectAnswer(index, button);

        });

        optionsElement.appendChild(button);
    });
}


// Check selected answer

function selectAnswer(index, button) {

    if (selectedAnswer !== null) {
        return;
    }

    selectedAnswer = index;

    const current = questions[currentQuestion];

    const allOptions =
        document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.disabled = true;
    });


    if (index === current.answer) {

        button.classList.add("correct");

        score++;

        message.textContent = "Correct!";

        message.style.color = "green";

    } else {

        button.classList.add("wrong");

        allOptions[current.answer]
            .classList.add("correct");

        message.textContent =
            "Wrong answer!";

        message.style.color = "red";
    }


    scoreElement.textContent =
        `Score: ${score}`;

    nextButton.disabled = false;
}


// Next question

nextButton.addEventListener("click", () => {

    if (selectedAnswer === null) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();
    }
});


// Final result

function showResult() {

    progressBar.style.width = "100%";

    questionNumber.textContent =
        "Quiz Completed";

    scoreElement.textContent =
        `Score: ${score}/${questions.length}`;

    questionElement.textContent =
        `You scored ${score} out of ${questions.length}`;

    optionsElement.innerHTML = "";

    message.textContent =
        "Quiz completed successfully!";

    message.style.color = "#333";

    nextButton.textContent =
        "Restart Quiz";

    nextButton.disabled = false;

    nextButton.onclick = restartQuiz;
}


// Restart quiz

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    nextButton.onclick = null;

    showQuestion();
}