const teams = [
  { name: "Anaheim Ducks", file: "audio/Ducks.mp3", aliases: ["ducks", "anaheim"] },
  { name: "Boston Bruins", file: "audio/Bruins.mp3", aliases: ["bruins", "boston"] },
  { name: "Buffalo Sabres", file: "audio/Sabres.mp3", aliases: ["sabres", "buffalo"] },
  { name: "Calgary Flames", file: "audio/Flames.mp3", aliases: ["flames", "calgary"] },
  { name: "Carolina Hurricanes", file: "audio/Hurricanes.mp3", aliases: ["hurricanes", "carolina", "canes"] },
  { name: "Chicago Blackhawks", file: "audio/Blackhawks.mp3", aliases: ["blackhawks", "chicago", "hawks"] },
  { name: "Colorado Avalanche", file: "audio/Avalanche.mp3", aliases: ["avalanche", "colorado", "avs"] },
  { name: "Columbus Blue Jackets", file: "audio/Blue_Jackets.mp3", aliases: ["blue jackets", "columbus", "jackets"] },
  { name: "Dallas Stars", file: "audio/Stars.mp3", aliases: ["stars", "dallas"] },
  { name: "Detroit Red Wings", file: "audio/Red_Wings.mp3", aliases: ["red wings", "detroit", "wings"] },
  { name: "Edmonton Oilers", file: "audio/Oilers.mp3", aliases: ["oilers", "edmonton"] },
  { name: "Florida Panthers", file: "audio/Panthers.mp3", aliases: ["panthers", "florida"] },
  { name: "Los Angeles Kings", file: "audio/Kings.mp3", aliases: ["kings", "los angeles", "la kings"] },
  { name: "Minnesota Wild", file: "audio/Wild.mp3", aliases: ["wild", "minnesota"] },
  { name: "Montreal Canadiens", file: "audio/Canadiens.mp3", aliases: ["canadiens", "montreal", "habs"] },
  { name: "Nashville Predators", file: "audio/Predators.mp3", aliases: ["predators", "nashville", "preds"] },
  { name: "New Jersey Devils", file: "audio/Devils.mp3", aliases: ["devils", "new jersey"] },
  { name: "New York Islanders", file: "audio/Islanders.mp3", aliases: ["islanders", "isles"] },
  { name: "New York Rangers", file: "audio/Rangers.mp3", aliases: ["rangers"] },
  { name: "Ottawa Senators", file: "audio/Senators.mp3", aliases: ["senators", "ottawa", "sens"] },
  { name: "Philadelphia Flyers", file: "audio/Flyers.mp3", aliases: ["flyers", "philadelphia", "philly"] },
  { name: "Pittsburgh Penguins", file: "audio/Penguins.mp3", aliases: ["penguins", "pittsburgh", "pens"] },
  { name: "San Jose Sharks", file: "audio/Sharks.mp3", aliases: ["sharks", "san jose"] },
  { name: "Seattle Kraken", file: "audio/Kraken.mp3", aliases: ["kraken", "seattle"] },
  { name: "St. Louis Blues", file: "audio/Blues.mp3", aliases: ["blues", "st louis", "st. louis"] },
  { name: "Tampa Bay Lightning", file: "audio/Lightning.mp3", aliases: ["lightning", "tampa bay", "tampa", "bolts"] },
  { name: "Toronto Maple Leafs", file: "audio/Maple_Leafs.mp3", aliases: ["maple leafs", "toronto", "leafs"] },
  { name: "Utah Mammoth", file: "audio/Utah.mp3", aliases: ["mammoth", "utah", "utah hockey club"] },
  { name: "Vancouver Canucks", file: "audio/Canucks.mp3", aliases: ["canucks", "vancouver"] },
  { name: "Vegas Golden Knights", file: "audio/Golden_Knights.mp3", aliases: ["golden knights", "vegas", "knights"] },
  { name: "Washington Capitals", file: "audio/Capitals.mp3", aliases: ["capitals", "washington", "caps"] },
  { name: "Winnipeg Jets", file: "audio/Jets.mp3", aliases: ["jets", "winnipeg"] }
];

let currentTeam = null;
let score = 0;
let total = 0;
let answered = false;

const audio = document.getElementById("horn-audio");
const playBtn = document.getElementById("play-btn");
const guessInput = document.getElementById("guess-input");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const datalist = document.getElementById("nhl-teams");

// Populate autocomplete dropdown with all 32 teams
teams.forEach(team => {
  const option = document.createElement("option");
  option.value = team.name;
  datalist.appendChild(option);
});

function loadQuestion() {
  answered = false;
  feedback.textContent = "";
  nextBtn.style.display = "none";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  guessInput.focus();

  currentTeam = teams[Math.floor(Math.random() * teams.length)];
  audio.src = currentTeam.file;
}

function checkAnswer() {
  if (answered) return;
  const userGuess = guessInput.value.trim().toLowerCase();
  if (!userGuess) return;

  answered = true;
  total++;
  guessInput.disabled = true;
  submitBtn.disabled = true;

  const isCorrect =
    userGuess === currentTeam.name.toLowerCase() ||
    currentTeam.aliases.includes(userGuess);

  if (isCorrect) {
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

submitBtn.onclick = checkAnswer;

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkAnswer();
  }
});

nextBtn.onclick = loadQuestion;
loadQuestion();
