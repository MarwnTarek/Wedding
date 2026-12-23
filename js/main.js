let symbols = ["♥", "❤", "💗", "✿", "❀", "✦", "💍", "🕊️", "🌹"];

setInterval(function () {
  let item = document.createElement("div");
  item.className = "heart";
  item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  item.style.left = Math.random() * 100 + "vw";
  item.style.fontSize = 12 + Math.random() * 18 + "px";
  item.style.animationDuration = 6 + Math.random() * 6 + "s";
  document.body.appendChild(item);

  item.addEventListener("animationend", function () {
    item.remove();
  });
}, 900);

let btn = document.querySelector(".menu-btn");
let nav = document.querySelector(".nav");

btn.addEventListener("click", function () {
  let isOpen = nav.classList.toggle("open");
  btn.classList.toggle("open", isOpen);
  btn.setAttribute("aria-expanded", isOpen);
});

nav.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    nav.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  });
});

let startDate = new Date("2024-07-20T00:00:00");

let yearsEl = document.getElementById("years");
let monthsEl = document.getElementById("months");
let daysEl = document.getElementById("days");
let hoursEl = document.getElementById("hours");
let minutesEl = document.getElementById("minutes");
let secondsEl = document.getElementById("seconds");

function updateCounter() {
  let diff = new Date() - startDate;

  let totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  let years = Math.floor(totalDays / 365);
  let rest = totalDays % 365;
  let months = Math.floor(rest / 30);
  let days = rest % 30;
  let hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  let minutes = Math.floor(diff / (1000 * 60)) % 60;
  let seconds = Math.floor(diff / 1000) % 60;

  yearsEl.textContent = years;
  monthsEl.textContent = months;
  daysEl.textContent = days;
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

document.querySelector(".logo-link").addEventListener("click", function (e) {
  e.preventDefault(); // امنع القفزة العادية
  window.scrollTo({ top: 0, behavior: "smooth" }); // اطلع لفوق بنعومة
});

