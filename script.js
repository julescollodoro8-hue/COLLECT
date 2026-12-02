
const personalities = [
  { name: "Marie Curie", category: "SCIENCE", symbol: "⚛️", color: "#54d6ff", stats: [88, 98, 99, 100, 99, 95] },
  { name: "Serena Williams", category: "SPORT", symbol: "🎾", color: "#ff55a5", stats: [95, 96, 98, 99, 98, 97] },
  { name: "Leonardo da Vinci", category: "ART", symbol: "🎨", color: "#e5bd65", stats: [85, 97, 100, 99, 100, 96] },
  { name: "Albert Einstein", category: "SCIENCE", symbol: "🧠", color: "#55baff", stats: [97, 99, 100, 100, 100, 99] },
  { name: "Michael Jordan", category: "SPORT", symbol: "🏀", color: "#ff8c42", stats: [99, 97, 99, 100, 100, 99] },
  { name: "Frida Kahlo", category: "ART", symbol: "🌺", color: "#ff668d", stats: [82, 91, 98, 95, 99, 91] },
  { name: "William Shakespeare", category: "LITERATURE", symbol: "📜", color: "#d9b36c", stats: [86, 97, 99, 100, 100, 98] },
  { name: "Ada Lovelace", category: "TECH", symbol: "💻", color: "#a78bfa", stats: [76, 94, 100, 96, 99, 91] },
  { name: "Cristiano Ronaldo", category: "SPORT", symbol: "⚽", color: "#f5cf52", stats: [100, 99, 98, 100, 99, 100] },
  { name: "Beyoncé", category: "MUSIC", symbol: "🎤", color: "#e8b65b", stats: [99, 98, 99, 99, 98, 100] },
  { name: "Nikola Tesla", category: "SCIENCE", symbol: "⚡", color: "#66d9ff", stats: [88, 96, 100, 98, 100, 95] },
  { name: "Taylor Swift", category: "MUSIC", symbol: "🎵", color: "#d58bff", stats: [100, 98, 97, 99, 95, 100] }
];

const rarities = [
  { name: "Common", chance: 48, color: "#a7b0c0" },
  { name: "Rare", chance: 27, color: "#42a5ff" },
  { name: "Epic", chance: 15, color: "#b46aff" },
  { name: "Legendary", chance: 7, color: "#ffb52e" },
  { name: "Mythic", chance: 2.5, color: "#ff4f8b" },
  { name: "Divine", chance: 0.5, color: "#fff0a6" }
];

const mutations = [
  { name: "Gold", color: "#ffd45c", symbol: "✦" },
  { name: "Crystal", color: "#77eaff", symbol: "❖" },
  { name: "Neon", color: "#8cff7a", symbol: "✧" },
  { name: "Shadow", color: "#a68cff", symbol: "◈" },
  { name: "Cosmic", color: "#e18cff", symbol: "✺" },
  { name: "Glitched", color: "#ff6d9d", symbol: "⌁" },
  { name: "Rainbow", color: "#ff9de2", symbol: "✿" }
];

const storageKey = "collect_cards_v2";
const packKey = "collect_packs_v2";

let collection = JSON.parse(localStorage.getItem(storageKey) || "[]");
let packs = JSON.parse(localStorage.getItem(packKey) || '{"mini":3,"classic":2,"mega":1}');

function saveGame() {
  localStorage.setItem(storageKey, JSON.stringify(collection));
  localStorage.setItem(packKey, JSON.stringify(packs));
}

function randomRarity() {
  let number = Math.random() * 100;
  for (const rarity of rarities) {
    number -= rarity.chance;
    if (number <= 0) return rarity;
  }
  return rarities[0];
}

function createCard() {
  const person = personalities[Math.floor(Math.random() * personalities.length)];
  const rarity = randomRarity();
  const mutation = Math.random() < 0.08
    ? mutations[Math.floor(Math.random() * mutations.length)]
    : null;

  const bonus = mutation ? 3 : 0;

  return {
    id: Date.now() + Math.random(),
    name: person.name,
    category: person.category,
    symbol: person.symbol,
    color: person.color,
    rarity: rarity.name,
    rarityColor: rarity.color,
    mutation: mutation ? mutation.name : null,
    mutationColor: mutation ? mutation.color : null,
    stats: person.stats.map(value => Math.min(100, value + bonus))
  };
}

function addGameStyles() {
  if (document.getElementById("collect-game-styles")) return;

  const style = document.createElement("style");
  style.id = "collect-game-styles";
  style.textContent = `
    #collect-game {
      max-width: 1150px;
      margin: 65px auto;
      padding: 25px 18px;
      color: #fff;
      font-family: inherit;
    }
    #collect-game h2 {
      font-size: clamp(26px, 5vw, 38px);
      margin-bottom: 8px;
    }
    #collect-game .cg-subtitle {
      color: #a7a7bd;
      margin-bottom: 28px;
    }
    #collect-game .cg-packs {
      display: grid;
      grid-template-columns: repeat(auto-fit,minmax(180px,1fr));
      gap: 16px;
      margin: 22px 0 42px;
    }
    #collect-game .cg-pack {
      padding: 22px 14px;
      border: 1px solid #38304f;
      border-radius: 17px;
      background: linear-gradient(145deg,#211b38,#11111d);
      text-align: center;
    }
    #collect-game .cg-pack-icon {
      font-size: 45px;
      margin: 8px;
    }
    #collect-game .cg-pack button {
      width: 100%;
      padding: 12px;
      margin-top: 15px;
      border: 0;
      border-radius: 10px;
      color: white;
      font-weight: bold;
      background: linear-gradient(90deg,#713bda,#a34ee8);
      cursor: pointer;
    }
    #collect-game button:disabled {
      opacity: .4;
      cursor: not-allowed;
    }
    #collect-game .cg-section-title {
      margin: 36px 0 18px;
      font-size: 24px;
    }
    #collect-game .cg-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit,minmax(155px,1fr));
      gap: 17px;
    }
    #collect-game .cg-card {
      position: relative;
      overflow: hidden;
      padding: 13px;
      border-radius: 17px;
      border: 1px solid var(--rarity);
      background:
        radial-gradient(circle at 50% 20%, color-mix(in srgb,var(--rarity) 32%,transparent),transparent 55%),
        linear-gradient(155deg,#252139,#101019 75%);
      box-shadow: 0 0 18px color-mix(in srgb,var(--rarity) 18%,transparent);
      text-align: center;
    }
    #collect-game .cg-card-art {
      display: grid;
      place-items: center;
      height: 125px;
      margin: 10px 0;
      border-radius: 12px;
      background: radial-gradient(circle,var(--person-color),#171526 72%);
      font-size: 64px;
      text-shadow: 0 0 20px white;
    }
    #collect-game .cg-rarity {
      color: var(--rarity);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    #collect-game .cg-card h3 {
      font-size: 16px;
      margin: 7px 0;
    }
    #collect-game .cg-category {
      color: #aaa6bd;
      font-size: 10px;
      letter-spacing: 1px;
    }
    #collect-game .cg-mutation {
      color: var(--mutation);
      font-size: 11px;
      font-weight: bold;
      margin: 7px 0;
    }
    #collect-game .cg-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5px;
      margin-top: 12px;
      text-align: left;
      font-size: 10px;
      color: #d7d4e5;
    }
    #collect-game .cg-stats span {
      padding: 5px;
      background: #ffffff0c;
      border-radius: 5px;
    }
    #collect-game .cg-empty {
      color: #999;
      padding: 25px;
      border: 1px dashed #49405e;
      border-radius: 12px;
      grid-column: 1/-1;
      text-align: center;
    }
    #collect-game .cg-result {
      display: grid;
      grid-template-columns: repeat(auto-fit,minmax(155px,1fr));
      gap: 15px;
      margin: 20px 0;
    }
    #collect-game .cg-count {
      color: #c4a4ff;
      font-size: 13px;
    }
  `;
  document.head.appendChild(style);
}

function cardHTML(card) {
  const labels = ["Popularity", "Influence", "Talent", "Achievements", "Legacy", "Global Reach"];

  return `
    <article class="cg-card"
      style="--rarity:${card.rarityColor};--person-color:${card.color};--mutation:${card.mutationColor || "#aaa"}">
      <div class="cg-rarity">${card.rarity}</div>
      <div class="cg-card-art">${card.symbol}</div>
      <div class="cg-category">${card.category}</div>
      <h3>${card.name}</h3>
      ${card.mutation ? `<div class="cg-mutation">${card.mutation} ${mutations.find(m => m.name === card.mutation).symbol} MUTATION</div>` : ""}
      <div class="cg-stats">
        ${labels.map((label, index) => `<span>${label}: <b>${card.stats[index]}</b></span>`).join("")}
      </div>
    </article>
  `;
}

function renderGame() {
  const root = document.getElementById("collect-game");
  if (!root) return;

  root.innerHTML = `
    <h2>🎴 COLLECT ARENA</h2>
    <p class="cg-subtitle">Open packs. Discover personalities. Build your collection.</p>

    <div class="cg-count">Your collection: ${collection.length} cards</div>

    <h3 class="cg-section-title">✦ BOOSTER PACKS</h3>
    <div class="cg-packs">
      ${[
        ["mini", "Mini Pack", "🎴", 3],
        ["classic", "Classic Pack", "💎", 5],
        ["mega", "Mega Pack", "👑", 10]
      ].map(([key, name, icon, amount]) => `
        <div class="cg-pack">
          <div class="cg-pack-icon">${icon}</div>
          <h3>${name}</h3>
          <p>${amount} cards inside</p>
          <p class="cg-count">Available: ${packs[key] || 0}</p>
          <button data-pack="${key}" ${!packs[key] ? "disabled" : ""}>OPEN PACK</button>
        </div>
      `).join("")}
    </div>

    <h3 class="cg-section-title">✦ YOUR COLLECTION</h3>
    <div class="cg-grid" id="cg-collection">
      ${collection.length
        ? [...collection].reverse().map(cardHTML).join("")
        : `<div class="cg-empty">Your collection is waiting for its first cards. Open a pack!</div>`
      }
    </div>

    <h3 class="cg-section-title">✦ NEW DISCOVERIES</h3>
    <div class="cg-result" id="cg-results">
      <div class="cg-empty">Your latest discoveries will appear here.</div>
    </div>
  `;

  root.querySelectorAll("[data-pack]").forEach(button => {
    button.addEventListener("click", () => openPack(button.dataset.pack));
  });
}

function openPack(type) {
  const amounts = { mini: 3, classic: 5, mega: 10 };
  if (!packs[type] || !amounts[type]) return;

  packs[type]--;
  const newCards = Array.from({ length: amounts[type] }, createCard);

  collection.push(...newCards);
  saveGame();

  renderGame();

  const results = document.getElementById("cg-results");
  results.innerHTML = newCards.map(cardHTML).join("");

  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initializeCollectGame() {
  const main = document.querySelector("main");
  if (!main) return;

  addGameStyles();

  if (!document.getElementById("collect-game")) {
    const section = document.createElement("section");
    section.id = "collect-game";
    section.innerHTML = "";
    main.appendChild(section);
  }

  renderGame();

  const startButton = document.getElementById("start-button");
  if (startButton) {
    startButton.addEventListener("click", () => {
      document.getElementById("collect-game").scrollIntoView({
        behavior: "smooth"
      });
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeCollectGame);
} else {
  initializeCollectGame();
}
