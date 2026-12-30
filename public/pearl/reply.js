const form = document.querySelector("form"),
  feedback = document.querySelector("#feedback"),
  prepared = document.querySelector("#prepared");
function message() {
  const data = new FormData(form);
  return [
    "Dear Kyan & Nadi,",
    data.get("attendance"),
    data.get("wish").trim(),
    "With love, " + data.get("guest").trim(),
  ]
    .filter(Boolean)
    .join("\n\n");
}
form.oninput = () => {
  feedback.textContent = "";
  prepared.hidden = true;
};
async function copyReply() {
  if (!form.reportValidity()) return;
  try {
    await navigator.clipboard.writeText(message());
    feedback.textContent =
      "Copied. Paste your reply into a message to Kyan and Nadi.";
  } catch {
    prepared.hidden = false;
    prepared.value = message();
    prepared.select();
    feedback.textContent = "Copy the text below and send it to Kyan and Nadi.";
  }
}
document.querySelector("#copy").onclick = copyReply;
form.onsubmit = async (e) => {
  e.preventDefault();
  if (!navigator.share) return copyReply();
  try {
    await navigator.share({ text: message() });
  } catch (err) {
    if (err.name !== "AbortError") await copyReply();
  }
};
if (!navigator.share) form.querySelector("button[type=submit]").hidden = true;
