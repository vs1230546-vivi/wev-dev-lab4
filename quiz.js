// Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development along with HTML and CSS to add interactivity?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0;

    // Loop through each question
    for (let i = 0; i < quizQuestions.length; i++) {
        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Handle cancel or empty input safely
        if (userAnswer === null) {
            userAnswer = "";
        }

        // Normalize the answer
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
            alert("Correct answer!");
            score++;
        } else {
            alert("Wrong answer. Correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display final score
    alert("Quiz completed! Your final score is " + score + " out of " + quizQuestions.length + ".");
}


// Start the quiz
runQuiz();
