function login() {

    const username =
    document.getElementById('username').value;

    localStorage.setItem('username', username);

    window.location.href = 'quiz.html';
}

async function loadQuestions() {

    const response =
    await fetch('http://localhost:5000/api/quiz');

    const data = await response.json();

    const questionBox =
    document.getElementById('question-box');

    data.forEach((q, index) => {

        questionBox.innerHTML += `
            <div>
                <h3>${index + 1}. ${q.question}</h3>
                <input type="text" id="ans${index}">
            </div>
        `;
    });
}

async function submitQuiz() {

    const response =
    await fetch('http://localhost:5000/api/submit', {
        method: 'POST'
    });

    const result = await response.json();

    localStorage.setItem('score', result.score);

    window.location.href = 'result.html';
}

if(window.location.pathname.includes('quiz.html')) {
    loadQuestions();
}