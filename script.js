
/* ==========================================
   COLLECT — GAME ENGINE V3
   Market • Binder • Economy • Packs • Saves
========================================== */

const SAVE_KEY = "collect_save_v3";
const OLD_SAVE_KEY = "collect_save_v2";

// ---------- PERSONALITY DATABASE ----------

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
  {name:"Kylian Mbappé",category:"SPORT",rarity:"Legendary",emoji:"⚽",price:65000,income:1100},
  {name:"Keanu Reeves",category:"CINEMA",rarity:"Epic",emoji:"🎭",price:18000,income:260},
  {name:"Jackie Chan",category:"CINEMA",rarity:"Legendary",emoji:"🥋",price:42000,income:700},
  {name:"Zendaya",category:"CINEMA",rarity:"Epic",emoji:"⭐",price:16000,income:240},
  {name:"David Bowie",category:"MUSIC",rarity:"Legendary",emoji:"🎸",price:48000,income:750},
  {name:"Eminem",category:"MUSIC",rarity:"Legendary",emoji:"🎧",price:52000,income:850},
  {name:"Pablo Picasso",category:"ART",rarity:"Mythic",emoji:"🖼️",price:200000,income:9000},
  {name:"Charles Darwin",category:"SCIENCE",rarity:"Epic",emoji:"🦎",price:17000,income:250},
  {name:"Isaac Newton",category:"SCIENCE",rarity:"Legendary",emoji:"🍎",price:60000,income:1000},
  {name:"Usain Bolt",category:"SPORT",rarity:"Legendary",emoji:"🏃",price:45000,income:700},
  {name:"Simone Biles",category:"SPORT",rarity:"Epic",emoji:"🤸",price:19000,income:290},
  {name:"Oprah Winfrey",category:"MEDIA",rarity:"Legendary",emoji:"📺",price:60000,income:1000},
  {name:"Steve Jobs",category:"TECH",rarity:"Mythic",emoji:"🍎",price:250000,income:12000},
  {name:"Mark Zuckerberg",category:"TECH",rarity:"Legendary",emoji:"🌐",price:70000,income:1300},
  {name:"Bill Gates",category:"TECH",rarity:"Mythic",emoji:"💻",price:220000,income:10000},
  {name:"Napoleon Bonaparte",category:"HISTORY",rarity:"Legendary",emoji:"👑",price:55000,income:900},
  {name:"Cleopatra",category:"HISTORY",rarity:"Mythic",emoji:"🐍",price:180000,income:7500},
  {name:"Vincent van Gogh",category:"ART",rarity:"Legendary",emoji:"🌻",price:50000,income:800},
  {name:"Kendrick Lamar",category:"MUSIC",rarity:"Epic",emoji:"🎙️",price:20000,income:320},
  {name:"Lady Gaga",category:"MUSIC",rarity:"Legendary",emoji:"🪩",price:50000,income:800},
  {name:"Neymar",category:"SPORT",rarity:"Epic",emoji:"⚽",price:30000,income:450},
  {name:"Roger Federer",category:"SPORT",rarity:"Legendary",emoji:"🎾",price:55000,income:900},
  {name:"Emma Watson",category:"CINEMA",rarity:"Epic",emoji:"🎬",price:16000,income:240},
  {name:"Christopher Nolan",category:"CINEMA",rarity:"Epic",emoji:"🎞️",price:18000,income:270},
  {name:"Walt Disney",category:"ART",rarity:"Mythic",emoji:"🏰",price:190000,income:8500},
  {name:"Alan Turing",category:"SCIENCE",rarity:"Legendary",emoji:"🔐",price:48000,income:750},
  {name:"Greta Thunberg",category:"SOCIETY",rarity:"Rare",emoji:"🌍",price:5000,income:65},
  {name:"Malala Yousafzai",category:"SOCIETY",rarity:"Epic",emoji:"📚",price:15000,income:220},
  {name:"Amelia Earhart",category:"HISTORY",rarity:"Epic",emoji:"✈️",price:17000,income:250},
  {name:"J.K. Rowling",category:"ART",rarity:"Legendary",emoji:"📖",price:45000,income:700}
];

// ---------- GAME CONFIGURATION ----------

const rarityColors = {
  Common:"#a5a5a5",
  Rare:"#42a5ff",
  Epic:"#bd70ff",
  Legendary:"#ffd166",
  Mythic:"#ff6b9d",
  Divine:"#70f0e2"
};

const mutations = [
  {name:"Gold",emoji:"✨",bonus:0.10},
  {name:"Crystal",emoji:"💎",bonus:0.12},
  {name:"Neon",emoji:"🌈",bonus:0.08},
  {name:"Shadow",emoji:"🌑",bonus:0.10},
  {name:"Cosmic",emoji:"🌌",bonus:0.15},
  {name:"Glitched",emoji:"👾",bonus:0.12},
  {name:"Rainbow",emoji:"🌈",bonus:0.18}
];

const packTypes = {
  mini:{name:"MINI PACK",cards:3,price:25000},
  classic:{name:"CLASSIC PACK",cards:5,price:60000},
  mega:{name:"MEGA PACK",cards:10,price:125000}
};

// ---------- SAVE SYSTEM ----------

function loadSave() {
  try {
    const current = localStorage.getItem(SAVE_KEY);
    if (current) return JSON.parse(current);

    const old = localStorage.getItem(OLD_SAVE_KEY);
    if (old) {
      const previous = JSON.parse(old);
      return {
        money:Math.max(100000,Number(previous.money)||0),
        owned:Array.isArray(previous.owned)?previous.owned:[],
        lastSeen:Number(previous.lastSeen)||Date.now(),
        totalEarned:0,
        totalBought:0
      };
    }
  } catch(error) {
    console.warn("Save loading error:",error);
  }

  return {
    money:100000,
    owned:[],
    lastSeen:Date.now(),
    totalEarned:0,
    totalBought:0
  };
}

let save = loadSave();

save.money = Math.max(100000,Number(save.money)||0);
save.owned = Array.isArray(save.owned)?save.owned:[];
save.lastSeen = Number(save.lastSeen)||Date.now();
save.totalEarned = Number(save.totalEarned)||0;
save.totalBought = Number(save.totalBought)||0;

function persist() {
  save.lastSeen = Date.now();
  try {
    localStorage.setItem(SAVE_KEY,JSON.stringify(save));
  } catch(error) {
    console.warn("Save error:",error);
  }
}

// ---------- ECONOMY ----------

function totalIncome() {
  return save.owned.reduce((total,card)=>total+Number(card.income||0),0);
}

function formatNumber(number) {
  return Math.floor(number).toLocaleString("fr-FR");
}

function addMoney(amount) {
  save.money += amount;
  save.totalEarned += amount;
}

function applyOfflineEarnings() {
  const now = Date.now();
  const elapsed = Math.max(0,(now-save.lastSeen)/1000);
  const cappedSeconds = Math.min(elapsed,8*60*60);
  const earned = totalIncome()*0.5*cappedSeconds;

  if (earned > 0) {
    addMoney(earned);
    showToast("BON RETOUR ! +" + formatNumber(earned) + " $ gagnés hors ligne");
  }
}

// ---------- CARD CREATION ----------

function createCard(personality,fromPack=false) {
  const card = {...personality};

  card.instanceId = Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  card.mutation = null;

  if (Math.random()<0.08) {
    const mutation = mutations[Math.floor(Math.random()*mutations.length)];
    card.mutation = mutation.name;
    card.mutationEmoji = mutation.emoji;
    card.income = Math.floor(card.income*(1+mutation.bonus));
  }

  card.acquiredAt = Date.now();
  card.fromPack = fromPack;
  return card;
}

function randomRarity() {
  const roll = Math.random()*100;
  if (roll<0.5) return "Divine";
  if (roll<3) return "Mythic";
  if (roll<10) return "Legendary";
  if (roll<25) return "Epic";
  if (roll<52) return "Rare";
  return "Common";
}

function drawPackCard() {
  const rarity = randomRarity();
  const candidates = personalities.filter(card=>card.rarity===rarity);
  const pool = candidates.length ? candidates : personalities;
  return createCard(pool[Math.floor(Math.random()*pool.length)],true);
}

// ---------- VISUAL STYLE ----------

function addGameStyles() {
  if (document.getElementById("collect-v3-styles")) return;

  const style = document.createElement("style");
  style.id = "collect-v3-styles";
  style.textContent = `
    .collect-controls {
      display:flex; flex-wrap:wrap; gap:10px;
      margin:18px 0; align-items:center;
    }
    .collect-controls input,.collect-controls select {
      background:#171323; color:white; border:1px solid #51416f;
      border-radius:10px; padding:12px; min-width:140px;
    }
    .collect-controls input { flex:1; min-width:190px; }
    .collect-card {
      flex:0 0 205px; width:205px; min-height:330px;
      padding:14px; border-radius:18px; text-align:center;
      background:linear-gradient(145deg,#28203e,#11101a);
      border:1px solid var(--rarity,#51416f);
      box-shadow:0 8px 25px #0005;
      scroll-snap-align:start; position:relative;
      transition:transform .2s,box-shadow .2s;
      overflow:hidden;
    }
    .collect-card:hover {
      transform:translateY(-5px);
      box-shadow:0 12px 30px #8e58ff33;
    }
    .collect-art {
      height:140px; border-radius:13px; margin:9px 0;
      display:grid; place-items:center; font-size:66px;
      background:radial-gradient(circle,var(--rarity,#7550a8),#171326 72%);
      position:relative;
    }
    .collect-card h3 { margin:9px 0 5px; font-size:16px; }
    .collect-rarity {
      font-size:11px; font-weight:900; letter-spacing:1px;
      color:var(--rarity); text-transform:uppercase;
    }
    .collect-income { color:#ffdf83; font-weight:bold; margin:9px 0; }
    .collect-price { color:#aaa; font-size:12px; margin-bottom:10px; }
    .collect-buy {
      width:100%; border:0; border-radius:9px; padding:11px;
      color:white; font-weight:bold; cursor:pointer;
      background:linear-gradient(90deg,#7544d8,#a45ce8);
    }
    .collect-buy:disabled { opacity:.4; cursor:not-allowed; }
    .collect-track {
      display:flex; gap:16px; overflow-x:auto; overflow-y:hidden;
      padding:12px 3px 25px; scroll-snap-type:x mandatory;
      -webkit-overflow-scrolling:touch; scrollbar-width:thin;
    }
    .collect-track::-webkit-scrollbar { height:7px; }
    .collect-track::-webkit-scrollbar-thumb {
      background:#7550a8; border-radius:10px;
    }
    .collect-section-title {
      display:flex; justify-content:space-between;
      align-items:center; gap:10px; flex-wrap:wrap;
    }
    .collect-small-btn {
      background:#292139; color:white; border:1px solid #51416f;
      border-radius:9px; padding:10px 13px; cursor:pointer;
    }
    .collect-toast {
      position:fixed; z-index:9999; bottom:22px; left:50%;
      transform:translateX(-50%); background:#211936;
      border:1px solid #a77aff; color:white; padding:14px 20px;
      border-radius:12px; box-shadow:0 8px 30px #0009;
      max-width:90%; text-align:center; animation:collectPop .25s ease;
    }
    @keyframes collectPop {
      from {opacity:0; transform:translate(-50%,15px);}
      to {opacity:1; transform:translate(-50%,0);}
    }
    .collect-reveal {
      animation:collectReveal .55s ease both;
    }
    @keyframes collectReveal {
      from {opacity:0; transform:scale(.75) rotateY(35deg);}
      to {opacity:1; transform:scale(1) rotateY(0);}
    }
    .collect-mutation {
      color:#ffe18a; font-size:11px; font-weight:bold;
    }
    .collect-empty {
      color:#aaa; padding:25px; text-align:center;
    }
    .collect-pack {
      min-width:150px; flex:1; text-align:center;
      background:linear-gradient(145deg,#29203e,#11101a);
      border:1px solid #66508c; border-radius:15px; padding:20px;
    }
    .collect-pack-icon { font-size:48px; margin:12px; }
    .collect-progress {
      height:7px; background:#302943; border-radius:10px;
      overflow:hidden; margin-top:12px;
    }
    .collect-progress > div {
      height:100%; background:linear-gradient(90deg,#8b5cf6,#f3d48a);
    }
    @media(max-width:500px) {
      .collect-card { flex-basis:175px; width:175px; }
      .collect-art { height:120px; }
    }
  `;
  document.head.appendChild(style);
}

// ---------- TOASTS ----------

function showToast(message) {
  const old = document.querySelector(".collect-toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.className = "collect-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(()=>toast.remove(),2800);
}

// ---------- MARKET ----------

let marketSearch = "";
let marketCategory = "ALL";
let marketRarity = "ALL";
let marketSort = "popular";

function setupMarketControls() {
  const market = document.getElementById("market-cards");
  if (!market || document.getElementById("collect-market-controls")) return;

  const controls = document.createElement("div");
  controls.id = "collect-market-controls";
  controls.className = "collect-controls";
  controls.innerHTML = `
    <input id="collect-search" type="search" placeholder="🔎 Search a personality...">
    <select id="collect-category">
      <option value="ALL">All categories</option>
      <option>SPORT</option><option>MUSIC</option>
      <option>CINEMA</option><option>SCIENCE</option>
      <option>TECH</option><option>ART</option>
      <option>HISTORY</option><option>INTERNET</option>
      <option>MEDIA</option><option>SOCIETY</option>
    </select>
    <select id="collect-rarity">
      <option value="ALL">All rarities</option>
      <option>Common</option><option>Rare</option>
      <option>Epic</option><option>Legendary</option>
      <option>Mythic</option><option>Divine</option>
    </select>
    <select id="collect-sort">
      <option value="popular">Featured</option>
      <option value="priceUp">Cheapest first</option>
      <option value="priceDown">Most expensive first</option>
      <option value="incomeDown">Highest income</option>
      <option value="name">Name A-Z</option>
    </select>
  `;

  market.parentElement.insertBefore(controls,market);

  document.getElementById("collect-search").addEventListener("input",event=>{
    marketSearch=event.target.value.toLowerCase();
    renderMarket();
  });

  document.getElementById("collect-category").addEventListener("change",event=>{
    marketCategory=event.target.value;
    renderMarket();
  });

  document.getElementById("collect-rarity").addEventListener("change",event=>{
    marketRarity=event.target.value;
    renderMarket();
  });

  document.getElementById("collect-sort").addEventListener("change",event=>{
    marketSort=event.target.value;
    renderMarket();
  });

  const arrows = document.createElement("div");
  arrows.style.cssText="display:flex;gap:8px;justify-content:flex-end;margin:0 0 8px";
  arrows.innerHTML=`
    <button class="collect-small-btn" id="market-left">←</button>
    <button class="collect-small-btn" id="market-right">→</button>
  `;
  market.parentElement.insertBefore(arrows,market);

  document.getElementById("market-left").onclick=()=>market.scrollBy({left:-400,behavior:"smooth"});
  document.getElementById("market-right").onclick=()=>market.scrollBy({left:400,behavior:"smooth"});

  market.classList.add("collect-track");
}

function makeCardHTML(card,index,owned=false) {
  const color=rarityColors[card.rarity]||"#aaa";
  const mutation=card.mutation
    ? `<div class="collect-mutation">${card.mutationEmoji||"✨"} ${card.mutation.toUpperCase()}</div>`
    : "";

  return `
    <article class="collect-card collect-reveal" style="--rarity:${color}">
      <div class="collect-rarity">${card.rarity}</div>
      <div class="collect-art">${card.emoji}</div>
      ${mutation}
      <h3>${card.name}</h3>
      <div class="muted">${card.category}</div>
      <div class="collect-income">+${formatNumber(card.income)} $ / sec</div>
      ${owned
        ? `<div class="collect-price">In your binder</div>`
        : `<div class="collect-price">Price: ${formatNumber(card.price)} $</div>
           <button class="collect-buy" data-buy="${index}">BUY CARD</button>`
      }
    </article>
  `;
}

function renderMarket() {
  const market=document.getElementById("market-cards");
  if (!market) return;

  let filtered=personalities.filter(card=>{
    const matchesName=card.name.toLowerCase().includes(marketSearch);
    const matchesCategory=marketCategory==="ALL"||card.category===marketCategory;
    const matchesRarity=marketRarity==="ALL"||card.rarity===marketRarity;
    return matchesName&&matchesCategory&&matchesRarity;
  });

  if (marketSort==="priceUp") filtered.sort((a,b)=>a.price-b.price);
  if (marketSort==="priceDown") filtered.sort((a,b)=>b.price-a.price);
  if (marketSort==="incomeDown") filtered.sort((a,b)=>b.income-a.income);
  if (marketSort==="name") filtered.sort((a,b)=>a.name.localeCompare(b.name));

  if (!filtered.length) {
    market.innerHTML='<div class="collect-empty">No personalities found.</div>';
    return;
  }

  market.innerHTML=filtered.map(card=>{
    const originalIndex=personalities.indexOf(card);
    return makeCardHTML(card,originalIndex,false);
  }).join("");
}

// ---------- BINDER ----------

function renderBinder() {
  const binder=document.getElementById("binder-cards");
  if (!binder) return;

  binder.classList.add("collect-track");

  if (!save.owned.length) {
    binder.innerHTML='<div class="collect-empty">📚 Your binder is waiting for its first cards.</div>';
    return;
  }

  binder.innerHTML=save.owned.map(card=>makeCardHTML(card,null,true)).join("");
}

// ---------- EMPIRE ----------

function renderEmpire() {
  const wallet=document.getElementById("wallet");
  const balance=document.getElementById("balance");
  const income=document.getElementById("income");
  const owned=document.getElementById("owned");

  if (wallet) wallet.textContent=formatNumber(save.money);
  if (balance) balance.textContent=formatNumber(save.money)+" $";
  if (income) income.textContent=formatNumber(totalIncome())+" $/s";
  if (owned) owned.textContent=save.owned.length;

  const empire=document.getElementById("empire");
  if (empire && !document.getElementById("collect-empire-extra")) {
    const extra=document.createElement("div");
    extra.id="collect-empire-extra";
    extra.className="panel";
    extra.innerHTML=`
      <h3>YOUR EMPIRE STATISTICS</h3>
      <p class="muted">Total earned: <strong id="total-earned">0 $</strong></p>
      <p class="muted">Cards purchased: <strong id="total-bought">0</strong></p>
      <p class="muted">Offline income: 50% of your normal income · Maximum 8 hours</p>
      <div class="collect-progress"><div id="empire-progress" style="width:0%"></div></div>
      <p class="muted">Next milestone: 1,000,000 $ balance</p>
    `;
    empire.appendChild(extra);
  }

  const earned=document.getElementById("total-earned");
  const bought=document.getElementById("total-bought");
  const progress=document.getElementById("empire-progress");

  if (earned) earned.textContent=formatNumber(save.totalEarned)+" $";
  if (bought) bought.textContent=save.totalBought;
  if (progress) progress.style.width=Math.min(100,save.money/1000000*100)+"%";
}

// ---------- BUYING CARDS ----------

function buyCard(index) {
  const personality=personalities[index];
  if (!personality) return;

  if (save.money<personality.price) {
    showToast("Not enough money! Keep collecting income.");
    return;
  }

  save.money-=personality.price;
  const card=createCard(personality,false);
  save.owned.push(card);
  save.totalBought++;

  persist();
  renderAll();
  showToast("✨ "+card.name+" added to your binder!");
}

// ---------- BOOSTER PACKS ----------

function setupPacks() {
  const section=document.getElementById("packs");
  if (!section || document.getElementById("collect-packs-shop")) return;

  const shop=document.createElement("div");
  shop.id="collect-packs-shop";
  shop.className="stats-grid";

  shop.innerHTML=Object.entries(packTypes).map(([key,pack])=>`
    <div class="collect-pack">
      <div class="collect-pack-icon">${key==="mini"?"🎴":key==="classic"?"💎":"👑"}</div>
      <h3>${pack.name}</h3>
      <p class="muted">${pack.cards} cards</p>
      <p class="price">${formatNumber(pack.price)} $</p>
      <button class="primary" data-pack="${key}">OPEN PACK</button>
    </div>
  `).join("");

  section.appendChild(shop);

  const odds=document.createElement("p");
  odds.className="muted";
  odds.textContent="Pack odds: Common 48% · Rare 27% · Epic 15% · Legendary 7% · Mythic 2.5% · Divine 0.5%. Mutations: 8% chance.";
  section.appendChild(odds);
}

function openPack(type) {
  const pack=packTypes[type];
  if (!pack) return;

  if (save.money<pack.price) {
    showToast("Not enough money for this pack!");
    return;
  }

  save.money-=pack.price;

  const newCards=[];
  for (let i=0;i<pack.cards;i++) {
    const card=drawPackCard();
    save.owned.push(card);
    newCards.push(card);
  }

  persist();
  renderAll();

  showToast("🎉 "+pack.name+" opened! "+newCards.length+" new cards!");
  showPackReveal(newCards);
}

function showPackReveal(cards) {
  const overlay=document.createElement("div");
  overlay.style.cssText=`
    position:fixed;inset:0;z-index:10000;background:#080610ed;
    display:flex;align-items:center;justify-content:center;
    flex-direction:column;padding:20px;overflow:auto;
  `;

  const title=document.createElement("h2");
  title.textContent="YOUR NEW CARDS!";
  title.style.textAlign="center";
  overlay.appendChild(title);

  const row=document.createElement("div");
  row.className="collect-track";
  row.style.maxWidth="100%";
  row.style.flexWrap="wrap";
  row.style.justifyContent="center";
  row.innerHTML=cards.map(card=>makeCardHTML(card,null,true)).join("");
  overlay.appendChild(row);

  const close=document.createElement("button");
  close.className="primary";
  close.textContent="CONTINUE";
  close.style.marginTop="20px";
  close.onclick=()=>overlay.remove();
  overlay.appendChild(close);

  document.body.appendChild(overlay);
}

// ---------- NAVIGATION + CLICK EVENTS ----------

function setupNavigation() {
  document.querySelectorAll(".nav button").forEach(button=>{
    button.addEventListener("click",()=>{
      document.querySelectorAll(".nav button").forEach(item=>item.classList.remove("active"));
      document.querySelectorAll(".view").forEach(view=>view.classList.remove("active"));

      button.classList.add("active");
      const target=document.getElementById(button.dataset.view);
      if (target) target.classList.add("active");

      renderAll();
    });
  });
}

document.addEventListener("click",event=>{
  const buy=event.target.closest("[data-buy]");
  if (buy) {
    buyCard(Number(buy.dataset.buy));
    return;
  }

  const pack=event.target.closest("[data-pack]");
  if (pack) {
    openPack(pack.dataset.pack);
  }
});

// ---------- ONLINE / OFFLINE TIME ----------

let hiddenAt=null;

document.addEventListener("visibilitychange",()=>{
  if (document.hidden) {
    hiddenAt=Date.now();
    persist();
  } else if (hiddenAt) {
    const elapsed=Math.max(0,(Date.now()-hiddenAt)/1000);
    const capped=Math.min(elapsed,8*60*60);
    const earnings=totalIncome()*0.5*capped;

    if (earnings>0) {
      addMoney(earnings);
      showToast("Welcome back! +"+formatNumber(earnings)+" $");
    }

    hiddenAt=null;
    persist();
    renderAll();
  }
});

// ---------- INITIALIZATION ----------

function renderAll() {
  renderMarket();
  renderBinder();
  renderEmpire();
}

function initializeCollect() {
  addGameStyles();

  // Pay offline earnings from the previous visit.
  applyOfflineEarnings();

  // Guarantee a starting balance of at least 100,000 $.
  save.money=Math.max(100000,save.money);

  setupMarketControls();
  setupPacks();
  setupNavigation();
  renderAll();
  persist();

  // Full income while the game is open and visible.
  setInterval(()=>{
    if (document.visibilityState==="visible") {
      const incomePerSecond=totalIncome();
      if (incomePerSecond>0) addMoney(incomePerSecond);
      renderEmpire();
      persist();
    }
  },1000);

  console.log("COLLECT V3 loaded successfully!");
  console.log("Personalities:",personalities.length);
  console.log("Cards owned:",save.owned.length);
  console.log("Income per second:",totalIncome());
}

initializeCollect();
