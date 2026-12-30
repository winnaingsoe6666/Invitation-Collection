const calendar = document.querySelector(".calendar");
for (const day of "SUN MON TUE WED THU FRI SAT".split(" "))
  calendar.insertAdjacentHTML(
    "beforeend",
    '<span class="week">' + day + "</span>",
  );
for (let n = 1; n <= 30; n++)
  calendar.insertAdjacentHTML(
    "beforeend",
    n === 22
      ? '<span class="special"><svg viewBox="0 0 60 55"><path d="M30 52C26 48 2 31 2 17C2 2 20 -3 30 10C40 -3 58 2 58 17C58 31 34 48 30 52Z" fill="#997243" stroke="#e2c795" stroke-width="3" stroke-dasharray="2 2"/></svg>22</span>'
      : "<span>" + n + "</span>",
  );
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.remove("wait");
  }),
);
document.querySelectorAll(".reveal").forEach((el) => {
  el.classList.add("wait");
  observer.observe(el);
});
document.querySelector("#save").onclick = () => {
  const stamp =
    new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const data = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kyan and Nadi//Wedding//EN",
    "BEGIN:VEVENT",
    "UID:20261122-kyan-nadi@wedding",
    "DTSTAMP:" + stamp,
    "DTSTART;VALUE=DATE:20261122",
    "DTEND;VALUE=DATE:20261123",
    "SUMMARY:Kyan & Nadi’s Wedding",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type: "text/calendar" }));
  a.download = "Kyan-and-Nadi.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  document.querySelector("#notice").textContent =
    "Open the .ics file in your calendar to save the date.";
};
