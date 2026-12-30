const $ = (s) => document.querySelector(s);
const { hosts, sons, venue, address, date, program, mapUrl } = ceremony;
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
  hosts,
  sons,
  city: venue,
  date: label,
  address,
})) {
  document
    .querySelectorAll("[data-" + key + "]")
    .forEach((el) => (el.textContent = value));
}
document.title = hosts + " မိသားစု | " + document.title;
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
    "PRODID:-//Mingalar//Shinbyu//MY",
    "BEGIN:VEVENT",
    "UID:" +
      compact(day) +
      "-" +
      encodeURIComponent(hosts + sons) +
      "@mingalar",
    "DTSTAMP:" +
      new Date().toISOString().replace(/[-:]/g, "").split(".")[0] +
      "Z",
    "DTSTART;VALUE=DATE:" + compact(day),
    "DTEND;VALUE=DATE:" + compact(new Date(+day + 86400000)),
    "SUMMARY:" + clean(sons + " တို့၏ ရှင်ပြုအလှူတော်"),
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
  a.download = "shinbyu.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
};
const form = $("form"),
  info = $("[role=status]"),
  manual = $("#manual");
function reply() {
  const f = new FormData(form);
  return [
    hosts + " မိသားစုသို့",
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
    .querySelectorAll(".inner,.spread>div,form")
    .forEach((el) => observer.observe(el));
}
if (
  new URLSearchParams(location.search).has("tile") &&
  window.top !== window.self
) {
  document.querySelector(".action").hidden = true;
}
