const teams = [
  { name: "Anaheim Ducks", file: "Ducks.mp3" },
  { name: "Boston Bruins", file: "Bruins.mp3" },
  { name: "Buffalo Sabres", file: "Sabres.mp3" },
  { name: "Calgary Flames", file: "Flames.mp3" },
  { name: "Carolina Hurricanes", file: "Hurricanes.mp3" },
  { name: "Chicago Blackhawks", file: "Blackhawks.mp3" },
  { name: "Colorado Avalanche", file: "Avalanche.mp3" },
  { name: "Columbus Blue Jackets", file: "Blue_Jackets.mp3" },
  { name: "Dallas Stars", file: "Stars.mp3" },
  { name: "Detroit Red Wings", file: "Red_Wings.mp3" },
  { name: "Edmonton Oilers", file: "Oilers.mp3" },
  { name: "Florida Panthers", file: "Panthers.mp3" },
  { name: "Los Angeles Kings", file: "Kings.mp3" },
  { name: "Minnesota Wild", file: "Wild.mp3" },
  { name: "Montreal Canadiens", file: "Canadiens.mp3" },
  { name: "Nashville Predators", file: "Predators.mp3" },
  { name: "New Jersey Devils", file: "Devils.mp3" },
  { name: "New York Islanders", file: "Islanders.mp3" },
  { name: "New York Rangers", file: "Rangers.mp3" },
  { name: "Ottawa Senators", file: "Senators.mp3" },
  { name: "Philadelphia Flyers", file: "Flyers.mp3" },
  { name: "Pittsburgh Penguins", file: "Penguins.mp3" },
  { name: "San Jose Sharks", file: "Sharks.mp3" },
  { name: "Seattle Kraken", file: "Kraken.mp3" },
  { name: "St. Louis Blues", file: "Blues.mp3" },
  { name: "Tampa Bay Lightning", file: "Lightning.mp3" },
  { name: "Toronto Maple Leafs", file: "Maple_Leafs.mp3" },
  { name: "Utah Mammoth", file: "Utah.mp3" },
  { name: "Vancouver Canucks", file: "Canucks.mp3" },
  { name: "Vegas Golden Knights", file: "Golden_Knights.mp3" },
  { name: "Washington Capitals", file: "Capitals.mp3" },
  { name: "Winnipeg Jets", file: "Jets.mp3" }
];

let currentTeam = null;
let score = 0;
let total = 0;

const audio = document.getElementById("horn-audio");
const playBtn = document.getElementById("play-btn");
const optionsDiv = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");

function loadQuestion() {
  feedback.textContent = "";
  nextBtn.style.display = "none";
  optionsDiv.innerHTML = "";

  currentTeam = teams[Math.floor(Math.random() * teams.length)];
  audio.src = currentTeam.file;

  const choices = [currentTeam];
  while (choices.length < 4) {
    const randomTeam = teams[Math.floor(Math.random() * teams.length)];
    if (!choices.includes(randomTeam)) choices.push(randomTeam);
  }
  choices.sort(() => Math.random() - 0.5);

  choices.forEach(team => {
    const btn = document.createElement("button");
    btn.textContent = team.name;
    btn.onclick = () => checkAnswer(team);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  total++;
  const buttons = optionsDiv.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);

  if (selected.name === currentTeam.name) {
    score++;
    feedback.textContent = `🚨 Goal! That's the ${currentTeam.name}.`;
  } else {
    feedback.textContent = `❌ Missed! That was the ${currentTeam.name}.`;
  }
  scoreDisplay.textContent = `Score: ${score} / ${total}`;
  nextBtn.style.display = "inline-block";
}

playBtn.onclick = () => {
  audio.currentTime = 0;
  audio.play();
};

nextBtn.onclick = loadQuestion;
loadQuestion();
