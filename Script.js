// ================= ACCORDION =================

const accordionButtons = document.querySelectorAll(".accordion-btn");

accordionButtons.forEach(button => {

    button.addEventListener("click", function () {

        const content = this.nextElementSibling;

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }

    });

});

// ================= QUIZ =================

document.getElementById("submitQuiz").addEventListener("click", function () {

    let score = 0;

    const answers = {
        q1: "b",
        q2: "b",
        q3: "c",
        q4: "a",
        q5: "c"
    };

    const correctText = {
        q1: "HyperText Markup Language",
        q2: "CSS",
        q3: "JavaScript",
        q4: "<h1>",
        q5: "color"
    };

    // Clear previous feedback
    for (let i = 1; i <= 5; i++) {
        document.getElementById("feedback" + i).innerHTML = "";
    }

    // Check each answer
    for (let i = 1; i <= 5; i++) {

        let question = "q" + i;
        let selected = document.querySelector('input[name="' + question + '"]:checked');

        if (selected) {

            if (selected.value === answers[question]) {

                score++;

                document.getElementById("feedback" + i).innerHTML =
                    "✅ Correct";

                document.getElementById("feedback" + i).style.color = "green";

            } else {

                document.getElementById("feedback" + i).innerHTML =
                    "❌ Incorrect. Correct Answer: <strong>" +
                    correctText[question] +
                    "</strong>";

                document.getElementById("feedback" + i).style.color = "red";

            }

        } else {

            document.getElementById("feedback" + i).innerHTML =
                "⚠ Please select an answer.";

            document.getElementById("feedback" + i).style.color = "orange";

        }

    }

    let message = "";

    if (score === 5) {

        message = "🏆 Excellent! You scored 100%!";

    } else if (score >= 3) {

        message = "👏 Good job! Keep practicing.";

    } else {

        message = "📚 Please review the lessons and try again.";

    }

    document.getElementById("score").innerHTML =
        "Your Score: <strong>" + score + " / 5</strong><br><br>" + message;

});