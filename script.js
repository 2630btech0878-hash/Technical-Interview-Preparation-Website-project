

function showAnswer(answerId) {

    let answer = document.getElementById(answerId);

    if (answer.style.display === "block") {
        answer.style.display = "none";
    } else {
        answer.style.display = "block";
    }

}




function searchQuestions() {

    let input = document.getElementById("searchBox");
    let filter = input.value.toLowerCase();

    let questions = document.getElementsByClassName("question");

    for (let i = 0; i < questions.length; i++) {

        let text = questions[i].innerText.toLowerCase();

        if (text.includes(filter)) {
            questions[i].style.display = "block";
        } else {
            questions[i].style.display = "none";
        }

    }

}




let mockQuestions = [

    "Tell me about yourself.",
    "What is Object Oriented Programming?",
    "What is the difference between C and C++?",
    "Explain the concept of an Array.",
    "What is a Database Management System?",
    "What are your strengths and weaknesses?",
    "Why should we hire you?"

];

let currentQuestion = 0;

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= mockQuestions.length) {
        currentQuestion = 0;
    }

    document.getElementById("mockQuestion").innerText =
        mockQuestions[currentQuestion];

}




function submitForm(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let message = document.getElementById("formMessage");

    message.innerText = "Thank you, " + name +
        "! Your form has been submitted successfully.";

    message.style.color = "green";

    document.querySelector("#contact form").reset();

}
