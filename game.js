const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuesions = [];

let questions = [
  {
    "question": "What is the full form of JVM?",
    "choice1": "Java Version Manager",
    "choice2": "Java Visual Method",
    "choice3": "Java Virtual Machine",
    "choice4": "Joint Virtual Module",
    "answer": 3
  },
  {
    "question": "Time complexity of Floyd-Warshall algorithm?",
    "choice1": "O(n^2)",
    "choice2": "O(n)",
    "choice3": "O(n log n)",
    "choice4": "O(n3)",
    "answer": 4
  },
  {
    "question": "What is the full form of SQL?",
    "choice1": "Sequential Question Language",
    "choice2": "Structured Query Language",
    "choice3": "Simple Query Language",
    "choice4": "Server Query Language",
    "answer": 2
  },
  {
    "question": "Which function is used to push an element to a vector in C++?",
    "choice1": "push()",
    "choice2": "push_back()",
    "choice3": "insert()",
    "choice4": "append()",
    "answer": 2
  },
  {
    "question": "What is the time complexity to search an element in a linked list?",
    "choice1": "O(n^2)",
    "choice2": "O(1)",
    "choice3": "O(log n)",
    "choice4": "O(n)",
    "answer": 4
  },
  {
    "question": "Who is CEO of OpenAI?",
    "choice1": "Elon Musk",
    "choice2": "Sam Altman",
    "choice3": "Sundar Pichai",
    "choice4": "Mark Zuckerberg",
    "answer": 2
  },
  {
    "question": "What does CPU stand for?",
    "choice1": "Computer Processing Unit",
    "choice2": "Central Processing Unit",
    "choice3": "Core Processor Unit",
    "choice4": "Central Performance Unit",
    "answer": 2
  },
  {
    "question": "Which language uses print() for output?",
    "choice1": "C++",
    "choice2": "Java",
    "choice3": "JavaScript",
    "choice4": "Python",
    "answer": 4
  },
  {
    "question": "What is the time complexity of linear search?",
    "choice1": "O(log n)",
    "choice2": "O(n^2)",
    "choice3": "O(1)",
    "choice4": "O(n)",
    "answer": 4
  },
  {
    "question": "What does HTTP stand for?",
    "choice1": "HTML Transfer Protocol",
    "choice2": "HighText Transfer Protocol",
    "choice3": "Hyperlink Transfer Text",
    "choice4": "HyperText Transfer Protocol",
    "answer": 4
  }
];

//CONSTANTS
const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 3;

startGame = () => {
  questionCounter = 0;
  score = 0;
  availableQuesions = [...questions];
  getNewQuestion();
};

getNewQuestion = () => {
  if (availableQuesions.length === 0 || questionCounter >= MAX_QUESTIONS) {
    //go to the end page
    return window.location.assign("/end.html");
  }
  questionCounter++;
  const questionIndex = Math.floor(Math.random() * availableQuesions.length);
  currentQuestion = availableQuesions[questionIndex];
  question.innerText = currentQuestion.question;

  choices.forEach(choice => {
    const number = choice.dataset["number"];
    choice.innerText = currentQuestion["choice" + number];
  });

  availableQuesions.splice(questionIndex, 1);
  acceptingAnswers = true;
};

choices.forEach(choice => {
  choice.addEventListener("click", e => {
    if (!acceptingAnswers) return;

    acceptingAnswers = false;
    const selectedChoice = e.target;
    const selectedAnswer = selectedChoice.dataset["number"];

    const classToApply =
      selectedAnswer == currentQuestion.answer ? "correct" : "incorrect";

    selectedChoice.parentElement.classList.add(classToApply);

    setTimeout(() => {
      selectedChoice.parentElement.classList.remove(classToApply);
      getNewQuestion();
    }, 1000);
  });
});

startGame();
