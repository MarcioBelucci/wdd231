import { favorites, setFavorite } from "./favorites.js";

const filters = document.querySelector("#filters");
const products = document.querySelector("#products");
const status = document.querySelector("#catalog-status");
const details = document.querySelector("#details");
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const filterNames = ["category", "brand", "level"];
let inventory = [];

function addElement(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function createCard(product, isFavorite) {
  const card = document.createElement("article");
  card.className = "card";
  if (product.image?.src) {
    const { src, alt, width, height } = product.image;
    const image = document.createElement("img");
    image.className = "product-image";
    image.alt = alt ?? "";
    image.loading = "lazy";
    image.decoding = "async";
    if (Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0) {
      image.width = width;
      image.height = height;
    }
    image.addEventListener("error", () => image.remove(), { once: true });
    card.append(image);
    image.src = src;
  }

  addElement(card, "h2", product.name);
  const properties = addElement(card, "dl", "");
  for (const [label, value] of [
    ["Category", product.category], ["Brand", product.brand],
    ["Price", product.price === null ? "Request a quote" : currency.format(product.price)], ["Skill level", product.level]
  ]) {
    addElement(properties, "dt", label);
    addElement(properties, "dd", value);
  }
  const actions = addElement(card, "div", "");
  actions.className = "actions";
  const more = addElement(actions, "button", "Details");
  more.setAttribute("aria-label", `Details for ${product.name}`);
  more.addEventListener("click", () => {
    details.querySelector("h2").textContent = product.name;
    details.querySelector("p").textContent = product.description;
    details.showModal();
  });
  const save = addElement(actions, "button", "Favorite");
  save.setAttribute("aria-label", `Favorite ${product.name}`);
  save.setAttribute("aria-pressed", String(isFavorite));
  save.addEventListener("click", () => {
    const selected = save.getAttribute("aria-pressed") === "false";
    const persisted = setFavorite(product, selected);
    save.setAttribute("aria-pressed", String(selected));
    if (!selected && filters.elements.favorites.checked) {
      render();
      filters.elements.favorites.focus();
    }
    if (!persisted) status.textContent = "Favorites are available for this visit only. Browser storage is unavailable.";
  });
  return card;
}

function render() {
  const controls = filters.elements;
  const savedIds = new Set(favorites().map(({ id }) => id));
  const maxPrice = controls.price.value;
  const visible = inventory.filter((item) =>
    filterNames.every((key) => !controls[key].value || item[key] === controls[key].value) &&
    (maxPrice === "" || (item.price !== null && item.price <= Number(maxPrice))) &&
    (!controls.favorites.checked || savedIds.has(item.id))
  );
  products.replaceChildren(...visible.map((item) => createCard(item, savedIds.has(item.id))));
  status.textContent = visible.length ? `${visible.length} of ${inventory.length} products` : "No products match these filters.";
}

async function loadCatalog() {
  try {
    const response = await fetch(new URL("../data/products.json", import.meta.url));
    if (!response.ok) throw new Error(`Catalog request failed (${response.status})`);
    inventory = await response.json();
    const params = new URLSearchParams(window.location.search);
    for (const key of filterNames) {
      const select = filters.elements[key];
      const options = [...new Set(inventory.map((item) => item[key]))].sort();
      select.append(...options.map((value) => {
        const label = key === "level" && value === "All levels"
          ? "Suitable for any level"
          : value;
        return new Option(label, value);
      }));
      if (options.includes(params.get(key))) select.value = params.get(key);
    }
    filters.addEventListener("input", render);
    render();
  } catch {
    status.textContent = "The equipment catalog could not load. Reload the page to try again.";
  }
}

loadCatalog();