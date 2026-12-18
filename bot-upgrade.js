
(() => {
  function setupBotUpgrade() {
    const root = document.getElementById("botlist");
    if (!root || root.dataset.upgraded) return;
    root.dataset.upgraded = "true";

    const style = document.createElement("style");
    style.textContent = `
      #botlist .upgrade-head {margin:18px 0;padding:18px;border-radius:16px;background:#111c2b;border:1px solid #263a52}
      #botlist .upgrade-head h2 {margin:0 0 8px}
      #botlist .upgrade-head p {color:#9eafc3;margin:0 0 14px}
      #botlist .upgrade-tabs {display:flex;gap:10px;margin:14px 0}
      #botlist .upgrade-tabs button {flex:1;padding:12px;border-radius:10px;border:1px solid #34465d;background:#172438;color:white}
      #botlist .upgrade-tabs button.active {background:#087f5b;border-color:#087f5b}
      #botlist .upgrade-section {display:grid;gap:12px}
      #botlist .upgrade-section h3 {margin:14px 0 2px}
      #botlist .premium-card {padding:16px;border:1px solid #9b7838;border-radius:14px;background:#171b24}
      #botlist .premium-card p {color:#aab6c5}
      #botlist .premium-card button {opacity:.65;cursor:not-allowed}
      #botlist .upgrade-hidden {display:none!important}
    `;
    document.head.appendChild(style);

    const existingBots = [...root.children];
    const free = document.createElement("div");
    free.className = "upgrade-section";
    free.id = "free-bots";

    const premium = document.createElement("div");
    premium.className = "upgrade-section upgrade-hidden";
    premium.id = "premium-bots";

    const heading = document.createElement("div");
    heading.className = "upgrade-head";
    heading.innerHTML = `
      <h2>TRADESLOT STRATEGY BOTS</h2>
      <p>Choose a strategy, review its settings and manage your trading risk.</p>
      <div class="upgrade-tabs">
        <button class="active" id="free-tab">FREE BOTS</button>
        <button id="premium-tab">PREMIUM BOTS 🔒</button>
      </div>
    `;

    const freeTitle = document.createElement("h3");
    freeTitle.textContent = "Free strategies";
    free.append(freeTitle, ...existingBots);

    const premiumTitle = document.createElement("h3");
    premiumTitle.textContent = "Advanced strategies";
    premium.append(premiumTitle);

    const premiumBots = [
      ["Smart Entry Pro", "Advanced entry confirmation and market-condition checks."],
      ["Trend Master", "Multi-step trend and momentum analysis."],
      ["Session Guardian", "Session limits and configurable trading schedules."],
      ["Risk Shield", "Trade limits and consecutive-loss protection."],
      ["Precision Scanner", "Advanced market scanning and entry filters."],
      ["Recovery Planner", "Strict recovery planning with maximum stake limits."]
    ];

    premiumBots.forEach(([name, description]) => {
      const card = document.createElement("div");
      card.className = "premium-card";
      const title = document.createElement("h3");
      title.textContent = name;
      const detail = document.createElement("p");
      detail.textContent = description;
      const status = document.createElement("small");
      status.textContent = "🔒 PREMIUM · COMING SOON";
      const button = document.createElement("button");
      button.textContent = "Locked";
      button.disabled = true;
      card.append(title, detail, status, button);
      premium.appendChild(card);
    });

    root.replaceChildren(heading, free, premium);

    const freeTab = document.getElementById("free-tab");
    const premiumTab = document.getElementById("premium-tab");

    freeTab.onclick = () => {
      free.classList.remove("upgrade-hidden");
      premium.classList.add("upgrade-hidden");
      freeTab.classList.add("active");
      premiumTab.classList.remove("active");
    };

    premiumTab.onclick = () => {
      premium.classList.remove("upgrade-hidden");
      free.classList.add("upgrade-hidden");
      premiumTab.classList.add("active");
      freeTab.classList.remove("active");
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupBotUpgrade);
  } else {
    setupBotUpgrade();
  }
})();
