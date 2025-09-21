// --- Quiz Logic ---
const questions = [
  { q: "Which language runs in a web browser?", a: "JavaScript", options: ["Python", "Java", "C++", "JavaScript"] },
  { q: "What does CSS stand for?", a: "Cascading Style Sheets", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Syntax", "None"] },
  { q: "What year was JavaScript launched?", a: "1995", options: ["1996", "1995", "1994", "None"] }
];

let currentQ = 0;
let score = 0;

function loadQuestion() {
  let q = questions[currentQ];
  let container = document.getElementById("quizContainer");
  container.innerHTML = `
    <p>${q.q}</p>
    ${q.options.map(opt => 
      `<button onclick="checkAnswer('${opt}')">${opt}</button>`
    ).join("")}
  `;
}

function checkAnswer(ans) {
  if (ans === questions[currentQ].a) {
    score++;
    alert("Correct!");
  } else {
    alert("Wrong!");
  }
}

document.getElementById("nextBtn").addEventListener("click", () => {
  currentQ++;
  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("score").innerText = `Your Score: ${score}/${questions.length}`;
    document.getElementById("quizContainer").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";
  }
});

// Load first question
loadQuestion();


// --- Carousel Logic ---
let currentImage = 1;

function showImage() {
  document.getElementById("carouselImage").src = `https://picsum.photos/600/300?random=${currentImage}`;
}

function nextImage() {
  currentImage++;
  showImage();
}

function prevImage() {
  currentImage--;
  if (currentImage < 1) currentImage = 5;
  showImage();
}


// --- API Fetch (Jokes) ---
async function fetchJoke() {
  let res = await fetch("https://official-joke-api.appspot.com/random_joke");
  let data = await res.json();
  document.getElementById("joke").innerText = data.setup + " - " + data.punchline;
}
