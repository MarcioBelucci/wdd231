const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#quote-summary");

if (params.has("name") && params.has("email") && params.has("message")) {
  const list = document.createElement("dl");
  const fields = [
    ["Full name", params.get("name")],
    ["Email", params.get("email")],
    ["Equipment", params.getAll("equipment").join(", ") || "No equipment selected"],
    ["Request details", params.get("message")]
  ];
  for (const [label, text] of fields) {
    const term = document.createElement("dt");
    const value = document.createElement("dd");
    term.textContent = label;
    value.textContent = text;
    list.append(term, value);
  }
  const note = document.createElement("p");
  note.textContent = "This is a preview of your request. It has not been sent.";
  summary.append(note, list);
} else {
  summary.textContent = "Fill out the quote form to review your request here.";
}
