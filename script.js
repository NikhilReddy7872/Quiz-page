// DOM Elements for all screens and buttons
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz Questions
const quizQuestions = [
  {
    question: "Which language is primarily used for web page styling?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "C++", correct: false },
    ],
  },
  {
    question: "Who is known as the Father of Computers?",
    answers: [
      { text: "Charles Babbage", correct: true },
      { text: "Alan Turing", correct: false },
      { text: "Bill Gates", correct: false },
      { text: "Steve Jobs", correct: false },
    ],
  },
  {
    question: "Which planet is the largest in our Solar System?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Machine Language", correct: false },
      { text: "Hyper Tool Markup Language", correct: false },
      { text: "Home Text Markup Language", correct: false },
    ],
  },
  {
    question:
      "Which method is used to add an element at the end of an array in JavaScript?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false },
    ],
  },
];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  //reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}
function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}

function showQuestion() {
  // Enable answer selection for the new question
  answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
  questionText.textContent = currentQuestion.question;

  //reset the answer container so that it doesn't keep adding buttons on top of each other
  answerContainer.innerHTML = "";

  // Create buttons for each answer
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    // Set the button text and attributes
    button.textContent = answer.text;
    // Add a class for styling and a data attribute to indicate if the answer is correct
    button.classList.add("answer-btn");
    // Store the correctness of the answer in a data attribute for later use
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    // Append the button to the answer container to the DOM
    answerContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // Prevent multiple selections
  if (answerDisabled) return;
  // Disable further selections until the next question
  answerDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  Array.from(answerContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    // Mark the selected button as incorrect if it was wrong and not all the reamining buttons as incorrect
    else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });
  // Update the score if the answer is correct
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  // Move to the next question after a short delay to allow the user to see the feedback
  setTimeout(() => {
    currentQuestionIndex++;
    // Check if there are more questions to show or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  // Display the final score
  finalScoreSpan.textContent = score;

  // Calculate the percentage score and display a message based on the performance
  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}
