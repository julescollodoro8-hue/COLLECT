
const personalities = [
  {name:"Tom Cruise",category:"CINEMA",rarity:"Legendary",emoji:"🎬",price:25000,income:300},
  {name:"Elon Musk",category:"TECH",rarity:"Divine",emoji:"🚀",price:5000000,income:100000},
  {name:"Serena Williams",category:"SPORT",rarity:"Epic",emoji:"🎾",price:12000,income:180},
  {name:"Cristiano Ronaldo",category:"SPORT",rarity:"Mythic",emoji:"⚽",price:250000,income:12000},
  {name:"Lionel Messi",category:"SPORT",rarity:"Mythic",emoji:"⚽",price:250000,income:11500},
  {name:"Beyoncé",category:"MUSIC",rarity:"Legendary",emoji:"🎤",price:40000,income:500},
  {name:"Taylor Swift",category:"MUSIC",rarity:"Mythic",emoji:"🎵",price:300000,income:15000},
  {name:"Marie Curie",category:"SCIENCE",rarity:"Legendary",emoji:"🧪",price:30000,income:400},
  {name:"Albert Einstein",category:"SCIENCE",rarity:"Mythic",emoji:"🧠",price:180000,income:8000},
  {name:"Leonardo da Vinci",category:"ART",rarity:"Divine",emoji:"🎨",price:900000,income:25000},
  {name:"Michael Jordan",category:"SPORT",rarity:"Legendary",emoji:"🏀",price:50000,income:800},
  {name:"Ariana Grande",category:"MUSIC",rarity:"Epic",emoji:"🎙️",price:15000,income:220},
  {name:"MrBeast",category:"INTERNET",rarity:"Mythic",emoji:"📹",price:220000,income:10000},
  {name:"Ada Lovelace",category:"SCIENCE",rarity:"Epic",emoji:"💻",price:14000,income:200},
  {name:"Nikola Tesla",category:"SCIENCE",rarity:"Legendary",emoji:"⚡",price:45000,income:650},
  {name:"William Shakespeare",category:"HISTORY",rarity:"Legendary",emoji:"📜",price:35000,income:450},
  {name:"Frida Kahlo",category:"ART",rarity:"Epic",emoji:"🌺",price:13000,income:190},
  {name:"Dwayne Johnson",category:"CINEMA",rarity:"Epic",emoji:"🎥",price:18000,income:280},
  {name:"Rihanna",category:"MUSIC",rarity:"Legendary",emoji:"💎",price:55000,income:900},
  {name:"Kylian Mbappé",category:"SPORT",rarity:"Legendary",emoji:"⚽",price:65000,income:1100}
];

const SAVE_KEY = "collect_save_v2";

let save = JSON.parse(localStorage.getItem(SAVE_KEY) || "null") || {
  money: 100000,
  owned: [],
  lastSeen: Date.now()
};

function persist() {
  save.lastSeen = Date.now();
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

function formatNumber(number) {
  return Math.floor(number).toLocaleString("fr-FR");
}

function totalIncome() {
  return save.owned.reduce((sum, card) => sum + card.income, 0);
}

function renderMarket() {
  const market = document.getElementById("market-cards");
  if (!market) return;

  market.innerHTML = personalities.map((card, index) => {
    const alreadyOwned = save.owned.some(item => item.name === card.name);

    return `
      <article class="placeholder-card">
        <div class="placeholder-art">${card.emoji}</div>
        <h3>${card.name}</h3>
        <p class="muted">${card.category} · ${card.rarity}</p>
        <p class="price">${formatNumber(card.income)} $ / sec</p>
        <p class="muted">Price: ${formatNumber(card.price)} $</p>
        <button class="primary" data-buy="${index}" ${alreadyOwned ? "disabled" : ""}>
          ${alreadyOwned ? "OWNED ✓" : "BUY CARD"}
        </button>
      </article>
    `;
  }).join("");
}

function renderBinder() {
  const binder = document.getElementById("binder-cards");
  if (!binder) return;

  if (save.owned.length === 0) {
    binder.innerHTML = '<p class="muted">Your binder is waiting for its first cards.</p>';
    return;
  }

  binder.innerHTML = save.owned.map(card => `
    <article class="placeholder-card">
      <div class="placeholder-art">${card.emoji}</div>
      <h3>${card.name}</h3>
      <p class="muted">${card.category} · ${card.rarity}</p>
      <p class="price">+${formatNumber(card.income)} $ / sec</p>
    </article>
  `).join("");
}

function renderEmpire() {
  const wallet = document.getElementById("wallet");
  const balance = document.getElementById("balance");
  const income = document.getElementById("income");
  const owned = document.getElementById("owned");

  if (wallet) wallet.textContent = formatNumber(save.money);
  if (balance) balance.textContent = formatNumber(save.money) + " $";
  if (income) income.textContent = formatNumber(totalIncome()) + " $/s";
  if (owned) owned.textContent = save.owned.length;
}

function buyCard(index) {
  const card = personalities[index];
  if (!card) return;

  if (save.owned.some(item => item.name === card.name)) {
    alert("You already own this card!");
    return;
  }

  if (save.money < card.price) {
    alert("Not enough money!");
    return;
  }

  save.money -= card.price;
  save.owned.push({...card});

  persist();
  renderAll();
}

function renderAll() {
  renderMarket();
  renderBinder();
  renderEmpire();
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-buy]");
  if (button) buyCard(Number(button.dataset.buy));
});

// Offline earnings: 50% of normal income.
const elapsedSeconds = Math.max(0, (Date.now() - save.lastSeen) / 1000);
const offlineSeconds = Math.min(elapsedSeconds, 8 * 60 * 60);
const offlineEarnings = totalIncome() * 0.5 * offlineSeconds;

if (offlineEarnings > 0) {
  save.money += offlineEarnings;
  alert("Welcome back! You earned " + formatNumber(offlineEarnings) + " $ while away.");
}

persist();
renderAll();

// Online earnings: full income every second.
setInterval(() => {
  save.money += totalIncome();
  renderEmpire();
  persist();
}, 1000);
