
/* =================================
   COLLECT — FIRST PLAYABLE VERSION
   ================================= */

const personalities = [
  {
    name: "Marie Curie",
    category: "SCIENCE",
    stats: [85, 95, 98, 100, 98, 95],
    rarity: "Legendary",
    description: "Scientifique pionnière et double prix Nobel."
  },
  {
    name: "Serena Williams",
    category: "SPORT",
    stats: [96, 95, 98, 100, 98, 99],
    rarity: "Epic",
    description: "L'une des plus grandes championnes de tennis."
  },
  {
    name: "Leonardo da Vinci",
    category: "ART",
    stats: [90, 98, 99, 100, 100, 98],
    rarity: "Mythic",
    description: "Artiste, inventeur et génie de la Renaissance."
  },
  {
    name: "Albert Einstein",
    category: "SCIENCE",
    stats: [98, 100, 100, 100, 100, 100],
    rarity: "Divine",
    description: "Physicien connu pour la théorie de la relativité."
  },
  {
    name: "Michael Jordan",
    category: "SPORT",
    stats: [99, 98, 99, 100, 100, 100],
    rarity: "Legendary",
    description: "Légende du basketball mondial."
  },
  {
    name: "Frida Kahlo",
    category: "ART",
    stats: [88, 94, 97, 96, 98, 92],
    rarity: "Epic",
    description: "Artiste mexicaine reconnue dans le monde entier."
  },
  {
    name: "William Shakespeare",
    category: "LITERATURE",
    stats: [92, 99, 98, 100, 100, 98],
    rarity: "Mythic",
    description: "Auteur majeur de la littérature anglaise."
  },
  {
    name: "Ada Lovelace",
    category: "SCIENCE",
    stats: [80, 94, 98, 96, 98, 90],
    rarity: "Rare",
    description: "Pionnière de l'histoire de l'informatique."
  }
];

const rarityWeights = [
  { name: "Common", weight: 48 },
  { name: "Rare", weight: 27 },
  { name: "Epic", weight: 15 },
  { name: "Legendary", weight: 7 },
  { name: "Mythic", weight: 2.5 },
  { name: "Divine", weight: 0.5 }
];

const mutations = [
  "Gold",
  "Crystal",
  "Neon",
  "Shadow",
  "Cosmic",
  "Glitched",
  "Rainbow"
];

const mutationChance = 0.08;

let collection = JSON.parse(
  localStorage.getItem("collect_collection") || "[]"
);

let packs = {
  mini: 3,
  classic: 2,
  mega: 1
};

const savedPacks = JSON.parse(
  localStorage.getItem("collect_packs") || "null"
);

if (savedPacks) packs = savedPacks;

const rarityColors = {
  Common: "#9292a5",
  Rare: "#42a5ff",
  Epic: "#b46cff",
  Legendary: "#ffae42",
  Mythic: "#ff4f91",
  Divine: "#ffe36e"
};

function saveGame() {
  localStorage.setItem(
    "collect_collection",
    JSON.stringify(collection)
  );

  localStorage.setItem(
    "collect_packs",
    JSON.stringify(packs)
  );
}

function randomRarity() {
  let number = Math.random() * 100;
  let total = 0;

  for (const rarity of rarityWeights) {
    total += rarity.weight;

    if (number < total) {
      return rarity.name;
    }
  }

  return "Common";
}

function generateCard() {
  const personality =
    personalities[
      Math.floor(Math.random() * personalities.length)
    ];

  const rarity = randomRarity();

  const hasMutation = Math.random() < mutationChance;

  const mutation = hasMutation
    ? mutations[Math.floor(Math.random() * mutations.length)]
    : null;

  return {
    id: crypto.randomUUID(),
    name: personality.name,
    category: personality.category,
    description: personality.description,
    stats: personality.stats,
    rarity,
    mutation,
    obtainedAt: new Date().toISOString()
  };
}

/* DESIGN */

const style = document.createElement("style");

style.textContent = `
.game-section {
  padding: 55px 7%;
}

.game-title {
  font-family: 'Orbitron', sans-serif;
  margin-bottom: 25px;
  font-size: 25px;
}

.pack-grid,
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(145px,1fr));
  gap: 16px;
}

.pack-box {
  background: linear-gradient(145deg,#191932,#101020);
  border: 1px solid #ffffff20;
  padding: 24px 14px;
  border-radius: 17px;
  text-align: center;
}

.pack-box .pack-icon {
  font-size: 43px;
  margin-bottom: 14px;
}

.pack-box h3 {
  font-family: 'Orbitron',sans-serif;
  font-size: 13px;
  margin-bottom: 8px;
}

.pack-box p {
  color: #aaaac0;
  font-size: 12px;
  margin-bottom: 16px;
}

.game-button {
  background: linear-gradient(100deg,#9145ed,#426fff);
  border: 0;
  padding: 12px 16px;
  color: white;
  border-radius: 9px;
  font-weight: 800;
  cursor: pointer;
}

.game-button:disabled {
  opacity: .35;
  cursor: not-allowed;
}

.collect-card {
  background: linear-gradient(145deg,#202039,#10101b);
  border: 2px solid var(--rarity-color,#888);
  border-radius: 16px;
  padding: 18px 14px;
  text-align: center;
  box-shadow: 0 0 20px color-mix(in srgb,var(--rarity-color) 20%,transparent);
  animation: cardReveal .5s ease both;
}

.collect-card .card-symbol {
  font-size: 45px;
  margin: 15px 0;
}

.collect-card h3 {
  font-family: 'Orbitron',sans-serif;
  font-size: 13px;
  margin: 10px 0;
}

.collect-card .rarity {
  color: var(--rarity-color);
  font-weight: 900;
  font-size: 11px;
  letter-spacing: 2px;
}

.collect-card p {
  color: #aaaac0;
  font-size: 11px;
  line-height: 1.5;
  margin: 9px 0;
}

.mutation {
  color: #ffe36e;
  font-size: 11px;
  font-weight: 900;
}

.stats-line {
  color: #c9c9dc;
  font-size: 10px;
  margin-top: 12px;
}

.game-message {
  color: #c9b0ff;
  margin: 20px 0;
  font-weight: 700;
}

.pack-results {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(145px,1fr));
  gap: 14px;
  margin-top: 25px;
}

.collection-info {
  color: #aaaac0;
  margin-bottom: 20px;
}

@keyframes cardReveal {
  from { opacity:0; transform:translateY(15px) scale(.92); }
  to { opacity:1; transform:translateY(0) scale(1); }
}

@media(max-width:500px) {
  .game-section { padding: 40px 6%; }
  .game-title { font-size: 20px; }
}
`;

document.head.appendChild(style);

/* CREATE GAME INTERFACE */

const game = document.createElement("section");

game.id = "game";
game.className = "game-section";

game.innerHTML = `
  <h2 class="game-title">🎴 OPEN YOUR PACKS</h2>

  <div class="pack-grid">
    <div class="pack-box">
      <div class="pack-icon">📦</div>
      <h3>MINI PACK</h3>
      <p>3 cartes · Possédés : <span id="mini-count"></span></p>
      <button class="game-button" data-pack="mini">OPEN</button>
    </div>

    <div class="pack-box">
      <div class="pack-icon">✨</div>
      <h3>CLASSIC PACK</h3>
      <p>5 cartes · Possédés : <span id="classic-count"></span></p>
      <button class="game-button" data-pack="classic">OPEN</button>
    </div>

    <div class="pack-box">
      <div class="pack-icon">👑</div>
      <h3>MEGA PACK</h3>
      <p>10 cartes · Possédés : <span id="mega-count"></span></p>
      <button class="game-button" data-pack="mega">OPEN</button>
    </div>
  </div>

  <p id="game-message" class="game-message">
    Bienvenue dans COLLECT !
  </p>

  <div id="pack-results" class="pack-results"></div>

  <hr style="border-color:#ffffff20;margin:45px 0">

  <h2 class="game-title">🏆 MY COLLECTION</h2>

  <p id="collection-info" class="collection-info"></p>

  <div id="collection-grid" class="card-grid"></div>

  <p style="color:#aaaac0;font-size:12px;margin-top:25px">
    Probabilités par carte : Common 48 % · Rare 27 % · Epic 15 % ·
    Legendary 7 % · Mythic 2,5 % · Divine 0,5 %.
    Mutation : 8 % de chance indépendamment de la rareté.
  </p>
`;

document.querySelector("main").appendChild(game);

/* DISPLAY CARDS */

function cardHTML(card) {
  const color = rarityColors[card.rarity];

  return `
    <article class="collect-card"
      style="--rarity-color:${color}">
      <div class="rarity">${card.rarity.toUpperCase()}</div>
      <div class="card-symbol">🎴</div>
      <h3>${card.name}</h3>
      <p>${card.category}</p>
      ${card.mutation
        ? `<div class="mutation">✦ ${card.mutation.toUpperCase()} MUTATION</div>`
        : ""}
      <p>${card.description}</p>
      <div class="stats-line">
        POP ${card.stats[0]} · INF ${card.stats[1]} · TAL ${card.stats[2]}
      </div>
    </article>
  `;
}

function updateCollection() {
  document.getElementById("collection-info").textContent =
    `${collection.length} carte(s) collectionnée(s) · ` +
    `${new Set(collection.map(card => card.name)).size} personnalité(s) différente(s)`;

  document.getElementById("collection-grid").innerHTML =
    collection.length
      ? collection.map(cardHTML).join("")
      : "<p>Votre collection est vide. Ouvrez votre premier pack !</p>";

  document.getElementById("mini-count").textContent = packs.mini;
  document.getElementById("classic-count").textContent = packs.classic;
  document.getElementById("mega-count").textContent = packs.mega;

  document.querySelectorAll("[data-pack]").forEach(button => {
    button.disabled = packs[button.dataset.pack] <= 0;
  });
}

/* OPEN PACKS */

function openPack(type) {
  if (packs[type] <= 0) return;

  const sizes = {
    mini: 3,
    classic: 5,
    mega: 10
  };

  packs[type]--;

  const newCards = [];

  for (let i = 0; i < sizes[type]; i++) {
    const card = generateCard();

    newCards.push(card);
    collection.push(card);
  }

  saveGame();

  document.getElementById("game-message").textContent =
    `🎉 ${newCards.length} nouvelle(s) carte(s) découverte(s) !`;

  document.getElementById("pack-results").innerHTML =
    newCards.map(cardHTML).join("");

  updateCollection();

  document.getElementById("pack-results").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

document.querySelectorAll("[data-pack]").forEach(button => {
  button.addEventListener("click", () => {
    openPack(button.dataset.pack);
  });
});

/* HOMEPAGE BUTTON */

document.getElementById("start-button").addEventListener("click", () => {
  game.scrollIntoView({
    behavior: "smooth"
  });
});

/* INITIALIZATION */

updateCollection();

console.log("COLLECT initialized successfully!");
