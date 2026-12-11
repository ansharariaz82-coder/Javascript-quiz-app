var quiz = [
  {
    question: "Q1: Which method converts a JSON string into a JavaScript object?",
    opt1: "JSON.stringify()",
    opt2: "JSON.parse()",
    opt3: "JSON.object()",
    opt4: "JSON.convert()",
    ans: "JSON.parse()",
  },
  {
    question: "Q2: What will typeof null return in JavaScript?",
    opt1: "'null'",
    opt2: "'undefined'",
    opt3: "'object'",
    opt4: "'number'",
    ans: "'object'",
  },
  {
    question: "Q3: Which array method creates a new array with elements that pass a test?",
    opt1: "forEach()",
    opt2: "filter()",
    opt3: "reduce()",
    opt4: "findIndex()",
    ans: "filter()",
  },
  {
    question: "Q4: How do you declare a constant variable in JavaScript?",
    opt1: "var",
    opt2: "let",
    opt3: "const",
    opt4: "constant",
    ans: "const",
  },
  {
    question: "Q5: Which event occurs when a user clicks on an HTML element?",
    opt1: "onmouseover",
    opt2: "onchange",
    opt3: "onclick",
    opt4: "onmouseclick",
    ans: "onclick",
  },
  {
    question: "Q6: What is the output of console.log(2 ** 3)?",
    opt1: "6",
    opt2: "8",
    opt3: "9",
    opt4: "5",
    ans: "8",
  },
  {
    question: "Q7: Which method removes the first element from an array?",
    opt1: "pop()",
    opt2: "shift()",
    opt3: "unshift()",
    opt4: "splice()",
    ans: "shift()",
  },
  {
    question: "Q8: How do you check if a variable x is an Array?",
    opt1: "typeof x === 'array'",
    opt2: "x.isArray()",
    opt3: "Array.isArray(x)",
    opt4: "x instanceof Object",
    ans: "Array.isArray(x)",
  },
  {
    question: "Q9: What does the === operator check?",
    opt1: "Only value",
    opt2: "Only data type",
    opt3: "Both value and data type",
    opt4: "Memory reference only",
    ans: "Both value and data type",
  },
  {
    question: "Q10: Which function is used to execute code after a set delay in milliseconds?",
    opt1: "setInterval()",
    opt2: "setTimeout()",
    opt3: "delay()",
    opt4: "wait()",
    ans: "setTimeout()",
  },
  {
    question: "Q11: What will Boolean('') return?",
    opt1: "true",
    opt2: "false",
    opt3: "undefined",
    opt4: "NaN",
    ans: "false",
  },
  {
    question: "Q12: Which keyword refers to the current object inside a method?",
    opt1: "self",
    opt2: "current",
    opt3: "this",
    opt4: "object",
    ans: "this",
  },
  {
    question: "Q13: How do you write a template literal in JavaScript?",
    opt1: "Using single quotes ' '",
    opt2: "Using double quotes \" \"",
    opt3: "Using backticks ` `",
    opt4: "Using parentheses ( )",
    ans: "Using backticks ` `",
  },
  {
    question: "Q14: Which method joins all elements of an array into a string?",
    opt1: "concat()",
    opt2: "join()",
    opt3: "merge()",
    opt4: "toStringArray()",
    ans: "join()",
  },
  {
    question: "Q15: What is the default value of an uninitialized variable in JavaScript?",
    opt1: "null",
    opt2: "0",
    opt3: "undefined",
    opt4: "false",
    ans: "undefined",
  },
];

var index = 0;
var score = 0;
var quizWindow;

function startQuiz() {
  index = 0;
  score = 0;

  var currentUrl = window.location.href;
  var folderPath = currentUrl.slice(0, currentUrl.lastIndexOf("/") + 1);

  quizWindow = window.open();

  var windowContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>JavaScript Quiz</title>
      <link href="https://jsdelivr.net" rel="stylesheet">
      <link href="https://googleapis.com" rel="stylesheet">
      <link rel="stylesheet" href="${folderPath}style.css">
    </head>
    <body>
      <header class="app-bar">
        <div class="brand-box">
          <span class="brand-badge">JS</span>
          <span class="fw-bold">Quiz Studio</span>
        </div>
        <div class="header-right">
          <span class="nav-pill">Live Quiz</span>
          <button class="swatch" title="Theme"></button>
        </div>
      </header>
      <div class="container quiz-wrap">
        <h1 class="quiz-title text-center">JavaScript Quiz</h1>
        <div id="quizContainer" class="card quiz-card p-4"></div>
      </div>
    </body>
    </html>
  `;

  quizWindow.document.write(windowContent);
  quizWindow.document.close();

  renderQuiz();
}

function renderQuiz() {
  var quizContainer = quizWindow.document.getElementById("quizContainer");
  var selected = quizWindow.document.querySelector('input[name="option"]:checked');

  if (index > 0) {
    if (selected === null) {
      quizWindow.alert("Please select an option first");
      return;
    }
    if (selected.value === quiz[index - 1].ans) {
      score++;
    }
  }

  if (!quiz[index]) {
    var percent = Math.round((score / quiz.length) * 100);

    var message = "Keep practicing, you will get there!";
    if (percent >= 80) {
      message = "Excellent work!";
    } else if (percent >= 50) {
      message = "Good job, a little more practice!";
    }

    quizContainer.innerHTML = `
      <div class="text-center">
        <p class="small-meta mb-1">Quiz complete</p>
        <h2 class="mb-3">Your Score is : ${score} / ${quiz.length}</h2>
        <div class="ring" style="--p: ${percent}"><span>${percent}%</span></div>
        <p class="mt-3 mb-4">${message}</p>
        <button class="btn btn-success w-100 mb-2" onclick="window.opener.restartQuiz()">Play again</button>
        <button class="btn btn-danger w-100" onclick="window.opener.finishQuiz()">Finish Quiz</button>
      </div>
    `;
    return;
  }

  var q = quiz[index];
  var barPercent = Math.round((index / quiz.length) * 100);

  quizContainer.innerHTML = `
    <p class="small-meta">Question ${index + 1} of ${quiz.length} | Score: ${score}</p>
    <div class="progress mb-4">
      <div class="progress-bar" style="width: ${barPercent}%"></div>
    </div>
    <p class="question-text">${q.question}</p>
    <div class="options">
      <label class="option-card"><input type="radio" name="option" value="${q.opt1}"> ${q.opt1}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt2}"> ${q.opt2}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt3}"> ${q.opt3}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt4}"> ${q.opt4}</label>
    </div>
    <button id="next" class="btn btn-success w-100 mt-3" onclick="window.opener.renderQuiz()">Next</button>
  `;

  if (index === quiz.length - 1) {
    var nextBtn = quizWindow.document.getElementById("next");
    nextBtn.innerHTML = "Submit";
    nextBtn.classList.add("btn-danger");
  }

  index++;
}

function restartQuiz() {
  index = 0;
  score = 0;
  renderQuiz();
}

function finishQuiz() {
  quizWindow.close();
}
