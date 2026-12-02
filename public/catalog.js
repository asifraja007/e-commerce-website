const products = [
  ["Studio Headphones", "Audio", "AU-101", 2499],
  ["Pocket Speaker", "Audio", "AU-102", 1499],
  ["USB-C Earbuds", "Audio", "AU-103", 799],
  ["Compact Keyboard", "Desk", "DK-201", 1999],
  ["Wireless Mouse", "Desk", "DK-202", 699],
  ["Aluminium Laptop Stand", "Desk", "DK-203", 1299],
  ["USB-C Charging Cable", "Power", "PW-301", 349],
  ["65W Travel Charger", "Power", "PW-302", 1799],
  ["10000 mAh Power Bank", "Power", "PW-303", 1199],
];
const query = document.querySelector("#query");
const category = document.querySelector("#category");
const rows = document.querySelector("tbody");
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
for (const name of new Set(products.map(product => product[1]))) {
  category.add(new Option(name, name));
}
function render() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  const matches = products.filter(([name, group, sku]) => {
    const searchable = [name, group, sku].join(" ").toLowerCase();
    return (!category.selectedIndex || group === category.value) && terms.every(term => searchable.includes(term));
  });
  rows.replaceChildren();
  for (const [name, group, sku, price] of matches) {
    const row = rows.insertRow();
    const title = row.insertCell();
    const code = document.createElement("small");
    code.textContent = sku;
    title.append(name, code);
    row.insertCell().textContent = group;
    row.insertCell().textContent = money.format(price);
  }
  document.querySelector("#count").textContent = matches.length + (matches.length === 1 ? " product" : " products");
  document.querySelector("#empty").hidden = matches.length > 0;
}
query.addEventListener("input", render);
category.addEventListener("change", render);
document.querySelector("button").addEventListener("click", () => {
  query.value = "";
  category.selectedIndex = 0;
  render();
  query.focus();
});
render();

async function prepareOffline() {
  const status = document.querySelector("#status");
  try {
    if (!("serviceWorker" in navigator)) throw new Error();
    await navigator.serviceWorker.register("/catalog-worker.js");
    await navigator.serviceWorker.ready;
    status.textContent = "Available offline";
  } catch {
    status.textContent = "Offline saving unavailable";
  }
}
prepareOffline();

