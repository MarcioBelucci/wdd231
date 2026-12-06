const storageKey = "mb-fly-favorites";
let saved = [];

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  if (Array.isArray(stored)) saved = stored.filter((item) => typeof item?.id === "string" && typeof item.name === "string");
} catch {
  
}

export function favorites() {
  return saved;
}

export function setFavorite(product, selected) {
  saved = saved.filter(({ id }) => id !== product.id);
  if (selected) saved.push({ id: product.id, name: product.name });
  try {
    localStorage.setItem(storageKey, JSON.stringify(saved));
    return true;
  } catch {
    return false;
  }
}
