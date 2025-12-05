// -------------------------------
// QUIZ QUESTIONS ARRAY
// -------------------------------
const quizQuestions = [
  {
    question: "What is the capital of India?",
    answer: "delhi"
  },
  {
    question: "What is 2 + 2?",
    answer: "4"
  },
  {
    question: "Who is known as the father of computers?",
    answer: "charles babbage"
  },
  {
    question: "Which language is used to style web pages?",
    answer: "css"
  },
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  }
];

// -------------------------------
// FUNCTION TO RUN THE QUIZ
// -------------------------------
function runQuiz() {
  let score = 0; // score start from zero

  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

    // Normalize user input
    userAnswer = userAnswer.toLowerCase().trim();

    // Check answer
    if (userAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct! 🎉");
    } else {
      alert("Wrong ❌\nCorrect answer: " + quizQuestions[i].answer);
    }
  }

  // Final score
  alert("Quiz Finished!\nYour Score: " + score + "/" + quizQuestions.length);
}

// -------------------------------
// START THE QUIZ
// -------------------------------
runQuiz();