import { favorites } from "./favorites.js";

const saved = favorites();
const fieldset = document.querySelector("#saved-gear");

if (saved.length) {
  fieldset.querySelector("p").remove();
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
}
