import { favorites } from "./favorites.js";

const fieldset = document.querySelector("#saved-gear");
const message = fieldset.querySelector("p");

async function showSavedGear() {
  const savedIds = new Set(favorites().map(({ id }) => id));
  if (!savedIds.size) return;

  try {
    const response = await fetch(new URL("../data/products.json", import.meta.url));
    if (!response.ok) throw new Error("Could not load equipment");
    const catalog = await response.json();
    const saved = catalog.filter(({ id }) => savedIds.has(id));
    if (!saved.length) return;

    message.remove();
    for (const product of saved) {
      const label = document.createElement("label");
      label.className = "checkbox";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "equipment";
      checkbox.value = product.name;
      label.append(checkbox, product.name);
      fieldset.append(label);
    }
  } catch {
    message.textContent = "Saved equipment could not load. You can still enter the gear you need below.";
  }
}

showSavedGear();
