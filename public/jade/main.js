const $ = (s) => document.querySelector(s);
const { groom, bride, venue, address, date, program, mapUrl } = wedding;
const day = new Date(date + "T00:00:00Z");
const number = (s) => s.replace(/\d/g, (n) => "၀၁၂၃၄၅၆၇၈၉"[n]);
const label =
  number(date.split("-").reverse().join(".")) +
  " (" +
  ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"][
    day.getUTCDay()
  ] +
  "နေ့)";
for (const [key, value] of Object.entries({
  groom,
  bride,
  city: venue,
  date: label,
  address,
})) {
  document
    .querySelectorAll("[data-" + key + "]")
    .forEach((el) => (el.textContent = value));
}
document.title = groom + " နှင့် " + bride + " | " + document.title;
if (mapUrl) {
  $("#map").hidden = false;
  $("#map").href = mapUrl;
}
for (const [when, what] of program) {
  const li = document.createElement("li"),
    t = document.createElement("time");
  t.textContent = when;
  li.append(t, what);
  $("ol").append(li);
}
$("[data-first]").textContent = wedding.first;
$("[data-second]").textContent = wedding.second;
$(".when").textContent = day.toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const month = $(".month"),
  start = new Date(+day);
start.setUTCDate(1);
for (const weekday of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
  const el = document.createElement("b");
  el.textContent = weekday;
  month.append(el);
}
for (let i = 0; i < start.getUTCDay(); i++)
  month.append(document.createElement("span"));
while (start.getUTCMonth() === day.getUTCMonth()) {
  const el = document.createElement("span");
  el.textContent = start.getUTCDate();
  if (+day === +start) el.className = "chosen";
  month.append(el);
  start.setUTCDate(start.getUTCDate() + 1);
}
function fit() {
  for (const el of document.querySelectorAll("h1 span")) {
    el.style.transform = "none";
    const available = el.parentElement.clientWidth;
    if (el.scrollWidth > available)
      el.style.transform = "scale(" + available / el.scrollWidth + ")";
  }
}
document.fonts.ready.then(fit);
window.addEventListener("resize", fit);
const clean = (s) =>
  s
    .replaceAll("\\", "\\\\")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;")
    .replace(/\r?\n/g, "\\n");
const compact = (d) => d.toISOString().slice(0, 10).replaceAll("-", "");
function fold(line) {
  let out = "",
    n = 0;
  for (const ch of line) {
    const size = new TextEncoder().encode(ch).length;
    if (n + size > 75) {
      out += "\r\n ";
      n = 1;
    }
    out += ch;
    n += size;
  }
  return out;
}
$("#save").onclick = () => {
  const data = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mingalar//Wedding//MY",
    "BEGIN:VEVENT",
    "UID:" +
      compact(day) +
      "-" +
      encodeURIComponent(groom + bride) +
      "@mingalar",
    "DTSTAMP:" +
      new Date().toISOString().replace(/[-:]/g, "").split(".")[0] +
      "Z",
    "DTSTART;VALUE=DATE:" + compact(day),
    "DTEND;VALUE=DATE:" + compact(new Date(+day + 86400000)),
    "SUMMARY:" + clean(groom + " နှင့် " + bride + " မင်္ဂလာပွဲ"),
    "LOCATION:" + clean(venue),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([data], { type: "text/calendar;charset=utf-8" }),
  );
  a.download = "mingalar.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
};
const form = $("form"),
  info = $("[role=status]"),
  manual = $("#manual");
function reply() {
  const f = new FormData(form);
  return [
    groom + " နှင့် " + bride + " သို့",
    f.get("status"),
    f.get("note").trim(),
    f.get("guest").trim(),
  ]
    .filter(Boolean)
    .join("\n\n");
}
form.oninput = () => {
  info.textContent = "";
  manual.hidden = true;
};
async function copy() {
  if (!form.reportValidity()) return;
  try {
    await navigator.clipboard.writeText(reply());
    info.textContent = "စာကူးယူပြီးပါပြီ။ သင့်စာပို့အက်ပ်မှတစ်ဆင့် ပို့ပေးပါ။";
  } catch {
    manual.hidden = false;
    manual.value = reply();
    manual.select();
    info.textContent = "အောက်ပါစာကို ကူးယူပို့ပေးပါ။";
  }
}
$("#copy").onclick = copy;
$("#share").hidden = !navigator.share;
form.onsubmit = async (e) => {
  e.preventDefault();
  if (!navigator.share) return copy();
  try {
    await navigator.share({ text: reply() });
  } catch (err) {
    if (err.name !== "AbortError") await copy();
  }
};
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        e.target.animate(
          [
            { opacity: 0.1, transform: "translateY(16px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 650, easing: "ease-out" },
        );
        observer.unobserve(e.target);
      }
  });
  document
    .querySelectorAll(".inner,.spread>div,form,#attire ul")
    .forEach((el) => observer.observe(el));
}
