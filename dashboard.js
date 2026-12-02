"use strict";

const cards = {
  graphite: {
    edition: "Graphite", type: "Physical", network: "Mastercard", last4: "3710", currency: "MXN", balanceCents: 2458000,
    demo: { prefix: "5555 0000 0000", expiry: "08/29", cvv: "137" }
  },
  silver: {
    edition: "Silver", type: "Virtual", network: "Visa", last4: "9016", currency: "USD", balanceCents: 126480,
    demo: { prefix: "4242 0000 0000", expiry: "04/30", cvv: "206" }
  },
  acid: {
    edition: "Acid Green", type: "Virtual", network: "Visa", last4: "6428", currency: "USD", balanceCents: 63840,
    demo: { prefix: "4242 0000 0000", expiry: "11/29", cvv: "384" }
  }
};

// Fictional, local-only account activity. Amounts use the card's billing currency.
const transactions = [
  { id: "GC-291126-0418", name: "Rappi", card: "graphite", category: "Delivery services", kind: "payments", cents: -10050, status: "Declined", at: "2026-11-29T12:41:00-06:00" },
  { id: "GC-291126-0401", name: "Panadería Rosetta", card: "graphite", category: "Cafés and bakeries", kind: "payments", cents: -18500, status: "Completed", at: "2026-11-29T10:07:00-06:00" },
  { id: "GC-291126-0392", name: "Uber", card: "silver", category: "Taxi services", kind: "payments", cents: -1480, status: "Completed", at: "2026-11-29T08:16:00-06:00" },
  { id: "GC-281126-0312", name: "USDC deposit", card: "acid", category: "Top-up", kind: "topups", cents: 25000, status: "Completed", at: "2026-11-28T19:38:00-06:00" },
  { id: "GC-281126-0305", name: "BBVA ATM", card: "graphite", category: "Cash withdrawal", kind: "withdrawals", cents: -150000, status: "Completed", at: "2026-11-28T18:24:00-06:00" },
  { id: "GC-281126-0287", name: "La Comer", card: "graphite", category: "Groceries", kind: "payments", cents: -84760, status: "Completed", at: "2026-11-28T14:12:00-06:00" },
  { id: "GC-271126-0250", name: "Steam", card: "silver", category: "Games", kind: "payments", cents: -1999, status: "Declined", at: "2026-11-27T20:18:00-06:00" },
  { id: "GC-271126-0227", name: "Spotify", card: "acid", category: "Music subscriptions", kind: "payments", cents: -1099, status: "Completed", at: "2026-11-27T09:02:00-06:00" },
  { id: "GC-261126-0218", name: "Bank transfer", card: "graphite", category: "Top-up", kind: "topups", cents: 480000, status: "Completed", at: "2026-11-26T17:45:00-06:00" },
  { id: "GC-261126-0210", name: "DiDi", card: "graphite", category: "Taxi services", kind: "payments", cents: -12680, status: "Completed", at: "2026-11-26T08:40:00-06:00" },
  { id: "GC-251126-0202", name: "Notion", card: "silver", category: "Software subscriptions", kind: "payments", cents: -1200, status: "Completed", at: "2026-11-25T12:10:00-06:00" },
  { id: "GC-251126-0193", name: "OXXO", card: "graphite", category: "Convenience stores", kind: "payments", cents: -7350, status: "Completed", at: "2026-11-25T08:30:00-06:00" },
  { id: "GC-241126-0185", name: "Airbnb", card: "silver", category: "Accommodation", kind: "payments", cents: -18475, status: "Completed", at: "2026-11-24T18:47:00-06:00" },
  { id: "GC-241126-0177", name: "USDC deposit", card: "silver", category: "Top-up", kind: "topups", cents: 35000, status: "Completed", at: "2026-11-24T09:11:00-06:00" },
  { id: "GC-231126-0168", name: "Santander ATM", card: "graphite", category: "Cash withdrawal", kind: "withdrawals", cents: -100000, status: "Completed", at: "2026-11-23T16:20:00-06:00" },
  { id: "GC-231126-0159", name: "Netflix", card: "acid", category: "Video subscriptions", kind: "payments", cents: -1549, status: "Completed", at: "2026-11-23T07:30:00-06:00" },
  { id: "GC-221126-0146", name: "Amazon", card: "silver", category: "Online shopping", kind: "payments", cents: -6230, status: "Declined", at: "2026-11-22T19:42:00-06:00" },
  { id: "GC-221126-0140", name: "Cafebrería El Péndulo", card: "graphite", category: "Books and cafés", kind: "payments", cents: -29800, status: "Completed", at: "2026-11-22T10:18:00-06:00" },
  { id: "GC-211126-0127", name: "iCloud+", card: "acid", category: "Cloud storage", kind: "payments", cents: -299, status: "Completed", at: "2026-11-21T08:00:00-06:00" },
  { id: "GC-201126-0118", name: "Bank transfer", card: "acid", category: "Top-up", kind: "topups", cents: 12500, status: "Completed", at: "2026-11-20T15:19:00-06:00" },
  { id: "GC-191126-0109", name: "Uber Eats", card: "silver", category: "Delivery services", kind: "payments", cents: -2240, status: "Completed", at: "2026-11-19T13:46:00-06:00" },
  { id: "GC-181126-0091", name: "Banorte ATM", card: "graphite", category: "Cash withdrawal", kind: "withdrawals", cents: -80000, status: "Declined", at: "2026-11-18T17:18:00-06:00" },
  { id: "GC-171126-0083", name: "Figma", card: "silver", category: "Design software", kind: "payments", cents: -1500, status: "Completed", at: "2026-11-17T10:15:00-06:00" },
  { id: "GC-161126-0074", name: "Mercado Libre", card: "graphite", category: "Online shopping", kind: "payments", cents: -62090, status: "Completed", at: "2026-11-16T13:21:00-06:00" }
];

const demoVerificationCodes = [
  { digits: "583194", card: "graphite", at: "2026-11-29T12:40:00-06:00" },
  { digits: "076283", card: "silver", at: "2026-11-29T08:15:00-06:00" },
  { digits: "461702", card: "acid", at: "2026-11-27T09:01:00-06:00" }
];

const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mexico_City", dateStyle: "medium" });
const timeFormat = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mexico_City", timeStyle: "short" });
const moneyFormat = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 });
const initialFilters = { card: "", status: "all", query: "" };
const filters = { ...initialFilters };
const selectedTypes = new Set();

const cardStrip = document.querySelector("#card-strip");
const totalBalance = document.querySelector("#total-balance");
const list = document.querySelector("#transaction-list");
const summary = document.querySelector("#filter-summary");
const dialog = document.querySelector("#sheet");
const dialogBody = document.querySelector("#sheet-body");
const menu = document.querySelector("#sidebar");
const menuButton = document.querySelector(".mobile-menu");
const scrim = document.querySelector(".nav-scrim");
const typeControl = document.querySelector(".type-control");
const typeToggle = document.querySelector("#filters-toggle");
const typePopover = document.querySelector("#type-popover");
const typeOptions = [...document.querySelectorAll("#transaction-types input")];
const declinedOption = document.querySelector("#declined-only");
let dialogOpener;
let topupSequence = 0;

function glyph(name) {
  return `<svg class="glyph" data-glyph="${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="assets/glyphs.svg?v=58f9eb5eff48#${name}"></use></svg>`;
}

function networkBadge(network) {
  const visa = network === "Visa";
  return `<span class="network ${visa ? "visa" : "mastercard"}"><img src="assets/${visa ? "visa-mark.svg" : "mastercard-mark.svg"}" alt="${network}"></span>`;
}

function displayDate(entry) { return dateFormat.format(new Date(entry.at)); }
function displayTime(entry) { return timeFormat.format(new Date(entry.at)); }
function balanceText(card) { return "$" + moneyFormat.format(card.balanceCents / 100); }
function amountText(entry) { return (entry.cents > 0 ? "+$" : "−$") + moneyFormat.format(Math.abs(entry.cents) / 100); }
function amountClass(entry) {
  if (entry.status === "Declined") return "is-declined";
  return entry.cents > 0 ? "is-credit" : "";
}

function renderCards() {
  const totalCents = Object.values(cards).reduce((total, card) => total + card.balanceCents, 0);
  const totalAmount = totalCents / 100;
  const fullTotal = "$" + moneyFormat.format(totalAmount);
  const compactTotal = fullTotal.length > 13;
  totalBalance.textContent = compactTotal ? "$" + compactFormat.format(totalAmount) : fullTotal;
  totalBalance.title = compactTotal ? fullTotal : "";

  const issuedCardMarkup = Object.entries(cards).map(([key, card]) => {
    const fullBalance = balanceText(card);
    const value = fullBalance.length > 13 ? "$" + compactFormat.format(card.balanceCents / 100) : fullBalance;
    return `<div class="card-tile">
      <button type="button" class="bank-card" data-card="${key}" aria-pressed="${filters.card === key}"
        title="${card.edition} · ${card.network} ${card.last4} · ${fullBalance} ${card.currency}"
        aria-label="Filter by ${card.edition}, Goblin ${card.type}, ${card.network} ending in ${card.last4}, available balance ${fullBalance} ${card.currency}">
        <img class="card-face" src="assets/card-${key}.svg" alt="">
        <span class="card-id">${networkBadge(card.network)}<span>•• ${card.last4}</span></span>
        <span class="card-balance"><span class="balance-label">${card.type}</span>
          <span class="balance-value${value.length > 10 ? " long" : ""}">${value}</span></span>
      </button>
      <button type="button" class="card-details-button" data-card-details="${key}" aria-haspopup="dialog"
        aria-label="View card details for ${card.edition} ending in ${card.last4}" title="View card details">
        ${glyph("card-details")}
      </button>
    </div>`;
  }).join("");
  cardStrip.innerHTML = `${issuedCardMarkup}
    <button class="card-tile order-card-tile" type="button" data-action="order-card"
      aria-label="Order a new card" title="Order a new card" aria-haspopup="dialog" aria-controls="sheet">
      ${glyph("order-card")}
    </button>`;
}

function matches(entry) {
  const card = cards[entry.card];
  const searchText = [entry.name, entry.category, card.network, card.last4, card.edition, card.currency, entry.status, entry.id].join(" ").toLowerCase();
  return (!filters.card || entry.card === filters.card)
    && (selectedTypes.size === 0 || selectedTypes.has(entry.kind))
    && (filters.status === "all" || entry.status.toLowerCase() === filters.status)
    && (!filters.query || searchText.includes(filters.query.toLowerCase()));
}

function updateLedgerFade() {
  const viewport = list.getBoundingClientRect();
  const maxScroll = Math.max(0, list.scrollHeight - list.clientHeight);
  const offset = Math.max(0, Math.min(list.scrollTop, maxScroll));

  // Find the row crossing this edge, even when text wraps or the font size changes.
  function fadeAt(edge) {
    let first = 0;
    let last = list.children.length - 1;
    while (first <= last) {
      const index = Math.floor((first + last) / 2);
      const { top, bottom } = list.children[index].getBoundingClientRect();
      if (edge < top) last = index - 1;
      else if (edge > bottom) first = index + 1;
      else return Math.round(Math.min(edge - top, bottom - edge, 28, viewport.height / 5));
    }
    return 0;
  }
  const top = offset > 0.5 ? fadeAt(viewport.top) : 0;
  const bottom = maxScroll - offset > 0.5 ? fadeAt(viewport.bottom) : 0;
  list.style.setProperty("--fade-top", top + "px");
  list.style.setProperty("--fade-bottom", bottom + "px");
  list.toggleAttribute("data-clipped", top > 0 || bottom > 0);
}

function renderLedger() {
  const visible = transactions.filter(matches);
  list.innerHTML = visible.map(entry => {
    const card = cards[entry.card];
    const declined = entry.status === "Declined";
    return `<li>
      <button type="button" class="transaction entry-grid" data-transaction="${entry.id}" aria-haspopup="dialog"
        aria-label="Open ${entry.name}, ${card.network} ${card.last4}, ${entry.category}, ${amountText(entry)} ${card.currency}, ${entry.status}">
        <span class="merchant-cell">
          <span class="placeholder" aria-hidden="true"></span>
          <span class="merchant-copy"><span class="merchant-name">${entry.name}</span>
            <span class="meta">${networkBadge(card.network)}<span class="meta-text">${card.last4} · ${entry.category}</span></span>
          </span>
        </span>
        <span class="date-cell date-col"><span>${displayDate(entry)}</span><span class="subline">${displayTime(entry)}</span></span>
        <span class="amount-cell"><span class="amount ${amountClass(entry)}">${amountText(entry)}${declined ? glyph("declined") : ""}</span></span>
      </button>
    </li>`;
  }).join("");
  list.scrollTop = 0;
  document.querySelector("#empty-message").hidden = visible.length > 0;
  document.querySelector("#result-count").textContent = `${visible.length} ${visible.length === 1 ? "transaction" : "transactions"}`;
  for (const button of cardStrip.querySelectorAll("[data-card]")) button.setAttribute("aria-pressed", String(button.dataset.card === filters.card));
  for (const option of typeOptions) option.checked = selectedTypes.has(option.value);
  declinedOption.checked = filters.status === "declined";
  const activeCount = selectedTypes.size + Number(declinedOption.checked);
  const count = document.querySelector("#type-count");
  count.textContent = String(activeCount);
  count.hidden = activeCount === 0;
  document.querySelector("#clear-types").disabled = activeCount === 0;
  summary.replaceChildren();
  const labels = {
    card: filters.card && `${cards[filters.card].edition} · ${cards[filters.card].last4}`,
    query: filters.query
  };
  for (const [key, label] of Object.entries(labels)) {
    if (!label) continue;
    const chip = document.createElement("button");
    chip.className = "filter-chip";
    chip.dataset.clear = key;
    chip.setAttribute("aria-label", "Clear filter: " + label);
    chip.textContent = label;
    chip.insertAdjacentHTML("beforeend", glyph("close"));
    summary.append(chip);
  }
  summary.hidden = !summary.childElementCount;
  updateLedgerFade();
}

function showSheet(title, html, opener) {
  if (!dialog.open) {
    dialogOpener = opener || document.activeElement;
    if (dialogOpener.classList.contains("nav-item")) dialogOpener.setAttribute("aria-expanded", "true");
  }
  document.querySelector("#sheet-title").textContent = title;
  dialogBody.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  (dialogBody.querySelector("select, input") || dialog.querySelector(".close")).focus({ preventScroll: true });
}

function detailsMarkup(rows) {
  return `<dl class="details">${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function showCardDetails(key, opener) {
  const card = cards[key];
  showSheet("Card details", `<div class="credential-heading">
      ${networkBadge(card.network)}<strong>${card.edition}</strong><span>Demo card</span>
    </div>
    <dl class="credentials">
      <div class="credential-number"><dt>Card number</dt><dd>${card.demo.prefix} ${card.last4}</dd></div>
      <div><dt>Expiry date</dt><dd>${card.demo.expiry}</dd></div>
      <div><dt>CVV</dt><dd>${card.demo.cvv}</dd></div>
    </dl>`, opener);
}

function showVerificationCodes(opener) {
  const codes = [...demoVerificationCodes].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const rows = codes.map(code => {
    const card = cards[code.card];
    return `<li>
      <div class="verification-source">
        <span class="verification-card">${networkBadge(card.network)}<span>•• ${card.last4}</span></span>
        <time datetime="${code.at}">${displayDate(code)} · ${displayTime(code)}</time>
      </div>
      <span class="verification-digits">${code.digits}</span>
    </li>`;
  }).join("");
  showSheet("Card verification codes", `<p class="sheet-copy">Demo codes</p>
    <ul class="verification-list" aria-label="Recent verification codes">${rows}</ul>`, opener);
}

function showTransaction(id, opener, title = "Transaction details") {
  const entry = transactions.find(item => item.id === id);
  if (!entry) return;
  const card = cards[entry.card];
  const rows = [
    ["Status", entry.status],
    ["Card", `${card.network} · ${card.last4}`],
    [entry.kind === "payments" ? "Merchant category" : "Transaction type", entry.category],
    ["Date and time", `${displayDate(entry)} · ${displayTime(entry)}`],
    ["Transaction ID", entry.id]
  ];
  if (entry.balanceAfterCents !== undefined) {
    rows.push(["Balance after top-up", `$${moneyFormat.format(entry.balanceAfterCents / 100)} ${card.currency}`]);
  }
  showSheet(title, `<div class="receipt-lead">
      <span class="placeholder" aria-hidden="true"></span><h3>${entry.name}</h3>
      <p class="receipt-amount ${amountClass(entry)}">${amountText(entry)} <small>${card.currency}</small></p>
    </div>${detailsMarkup(rows)}`, opener);
}

function positionTypePopover() {
  if (typePopover.hidden) return;
  const trigger = typeToggle.getBoundingClientRect();
  const below = document.documentElement.clientHeight - trigger.bottom - 16;
  const above = trigger.top - 16;
  const height = typePopover.scrollHeight + typePopover.offsetHeight - typePopover.clientHeight;
  const useAbove = height > below && above > below;
  typePopover.classList.toggle("above-trigger", useAbove);
  typePopover.style.maxHeight = Math.max(0, useAbove ? above : below) + "px";
}

function setTypePopover(open, returnFocus = false) {
  typePopover.hidden = !open;
  typeToggle.setAttribute("aria-expanded", String(open));
  if (open) positionTypePopover();
  if (open || returnFocus) typeToggle.focus({ preventScroll: true });
}

function showCardOrder(opener) {
  const options = Object.entries(cards).map(([id, card]) =>
    `<option value="${id}">${card.edition} · ${card.type}</option>`
  ).join("");
  showSheet("Order a new card", `<form id="order-form" class="card-form">
    <label for="order-card">Card to order</label>
    <div class="card-select">
      <select id="order-card" name="card">${options}</select>
      ${glyph("chevron")}
    </div>
    <button class="action-button" type="submit">Place demo order</button>
  </form>`, opener);
}

function showTopUp(opener) {
  const key = filters.card || "graphite";
  const options = Object.entries(cards).map(([id, card]) =>
    `<option value="${id}" ${id === key ? "selected" : ""}>${card.edition} · ${card.network} ${card.last4}</option>`
  ).join("");
  showSheet("Top-up", `<form id="topup-form" class="card-form">
    <label for="fund-card">Card to top up</label>
    <div class="card-select">
      <select id="fund-card" name="card">${options}</select>
      ${glyph("chevron")}
    </div>
    <label for="fund-amount">Amount</label>
    <div class="topup-amount"><input id="fund-amount" name="amount" type="text" inputmode="decimal" required
      autocomplete="off" maxlength="19" placeholder="0.00" aria-describedby="fund-currency"><span id="fund-currency">${cards[key].currency}</span></div>
    <button class="action-button" type="submit">Add demo funds</button>
  </form>`, opener);
}

function postTopUp(form) {
  const input = form.elements.amount;
  const key = form.elements.card.value;
  const card = cards[key];
  const value = input.value.trim().replace(",", ".");
  const [units, fraction = ""] = value.split(".");
  const cents = Number((units || "0") + fraction.padEnd(2, "0"));
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(value) || cents <= 0) {
    input.setCustomValidity("Enter a positive amount with up to two decimal places.");
  } else if (!Number.isSafeInteger(card.balanceCents + cents)) {
    input.setCustomValidity("Enter a smaller amount.");
  }
  if (!form.reportValidity()) return;

  const entry = {
    id: "GC-TU-" + String(++topupSequence).padStart(4, "0"),
    name: "Demo deposit", card: key, category: "Top-up", kind: "topups", cents,
    status: "Completed", at: new Date().toISOString(), balanceAfterCents: card.balanceCents + cents
  };
  transactions.unshift(entry);
  card.balanceCents = entry.balanceAfterCents;
  renderCards();
  renderLedger();
  showTransaction(entry.id, null, "Top-up complete");
}

function setMenu(open, restoreFocus = true) {
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  scrim.hidden = !open;
  document.querySelector("main").inert = open;
  if (open) menu.querySelector(".drawer-close").focus();
  else if (restoreFocus && menuButton.getClientRects().length) menuButton.focus();
}

function openAction(action, opener) {
  if (action === "menu") { setMenu(true); return; }
  if (action === "close-menu") { setMenu(false); return; }
  if (menu.classList.contains("is-open")) { setMenu(false, false); opener = menuButton; }
  switch (action) {
    case "dashboard":
    case "reset":
      Object.assign(filters, initialFilters);
      selectedTypes.clear();
      renderLedger();
      if (action === "reset" || opener === menuButton) document.querySelector("#activity").focus({ preventScroll: true });
      break;
    case "cards":
      showSheet("My cards", Object.entries(cards).map(([key, card]) => `<button type="button" class="picker-item" data-pick-card="${key}">${networkBadge(card.network)}<span class="picker-label"><span>${card.edition}</span><small>${card.network} · ${card.last4} · ${card.currency}</small></span></button>`).join(""), opener);
      break;
    case "topup":
      showTopUp(opener);
      break;
    case "order-card":
      showCardOrder(opener);
      break;
    case "verification":
      showVerificationCodes(opener);
      break;
    case "search":
      showSheet("Search transactions", '<form class="search-box" id="search-form"><label class="sr-only" for="search-text">Merchant, category or last four digits</label><input id="search-text" type="search" maxlength="80" placeholder="Merchant, category or last four digits" autocomplete="off"><button class="action-button">Search</button></form>', opener);
      dialogBody.querySelector("input").value = filters.query;
      break;
    case "security":
      showSheet("Security", detailsMarkup([["Virtual card payments", "3D Secure"], ["Account sign-in options", "Passkey or security key"]]), opener);
      break;
    case "notifications": {
      const declined = transactions.find(entry => entry.status === "Declined");
      showSheet("Notifications", `<button class="picker-item" data-transaction="${declined.id}"><span class="picker-label"><span>${declined.name} payment declined</span><small>${displayDate(declined)} · ${displayTime(declined)}</small></span></button>`, opener);
      break;
    }
    case "profile":
      showSheet("Account", detailsMarkup([["Profile", "Demo account"], ["Cards", "1 physical · 2 virtual"]]), opener);
      break;
    case "faq":
      showSheet("FAQs", '<details class="faq-item" open><summary>How do I open a transaction?</summary><p class="sheet-copy">Select any row to see its status, card, category and transaction ID.</p></details><details class="faq-item"><summary>How do I see activity for one card?</summary><p class="sheet-copy">Select a card above the list. Select it again to see activity across all your cards.</p></details>', opener);
      break;
  }
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (dialog.contains(button) && button.classList.contains("close")) { dialog.close(); return; }
  if (data.transaction) { showTransaction(data.transaction, button); return; }
  if (data.cardDetails) { showCardDetails(data.cardDetails, button); return; }
  if (data.action) { openAction(data.action, button); return; }
  if (data.card) filters.card = filters.card === data.card ? "" : data.card;
  else if (data.clear) filters[data.clear] = "";
  else if (data.pickCard) { filters.card = data.pickCard; dialog.close(); }
  else return;
  renderLedger();
  if (data.clear) document.querySelector("#activity").focus({ preventScroll: true });
});
dialog.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "topup-form") { postTopUp(form); return; }
  if (form.id === "order-form") {
    const card = cards[form.elements.card.value];
    showSheet("Demo order placed", detailsMarkup([["Card", card.edition], ["Card type", card.type]]));
    return;
  }
  if (form.id !== "search-form") return;
  filters.query = dialogBody.querySelector("input").value.trim();
  dialog.close();
  renderLedger();
});
dialog.addEventListener("input", event => {
  if (event.target.id === "fund-amount") event.target.setCustomValidity("");
});
dialog.addEventListener("change", event => {
  if (event.target.id === "fund-card") {
    dialogBody.querySelector("#fund-currency").textContent = cards[event.target.value].currency;
    dialogBody.querySelector("#fund-amount").setCustomValidity("");
  }
});
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  if (dialog.open) return;
  dialogBody.replaceChildren();
  if (dialogOpener?.classList.contains("nav-item")) dialogOpener.removeAttribute("aria-expanded");
  if (dialogOpener?.isConnected && dialogOpener.getClientRects().length) dialogOpener.focus({ preventScroll: true });
  dialogOpener = null;
});
typeToggle.addEventListener("click", () => setTypePopover(typePopover.hidden));
list.addEventListener("scroll", updateLedgerFade, { passive: true });
new ResizeObserver(updateLedgerFade).observe(list);
window.addEventListener("resize", positionTypePopover);
window.addEventListener("scroll", positionTypePopover, { passive: true });
typePopover.addEventListener("change", event => {
  const option = event.target;
  if (option === declinedOption) filters.status = option.checked ? "declined" : "all";
  else if (option.checked) selectedTypes.add(option.value);
  else selectedTypes.delete(option.value);
  renderLedger();
});
document.querySelector("#done-types").addEventListener("click", () => setTypePopover(false, true));
document.querySelector("#clear-types").addEventListener("click", () => {
  selectedTypes.clear();
  filters.status = "all";
  document.querySelector("#done-types").focus({ preventScroll: true });
  renderLedger();
});
document.addEventListener("pointerdown", event => {
  if (!typePopover.hidden && !typeControl.contains(event.target)) setTypePopover(false);
});
typeControl.addEventListener("focusout", event => {
  if (!typePopover.hidden && event.relatedTarget && !typeControl.contains(event.relatedTarget)) setTypePopover(false);
});
scrim.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !typePopover.hidden) {
    event.preventDefault();
    setTypePopover(false, true);
    return;
  }
  if (!menu.classList.contains("is-open")) return;
  if (event.key === "Escape") { setMenu(false); return; }
  if (event.key !== "Tab") return;
  const items = menu.querySelectorAll("button");
  if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus(); }
  else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus(); }
});
matchMedia("(min-width: 761px)").addEventListener("change", event => {
  if (event.matches && menu.classList.contains("is-open")) setMenu(false, false);
});
renderCards();
renderLedger();
