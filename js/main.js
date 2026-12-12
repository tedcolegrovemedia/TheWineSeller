// TheWineSeller — small interactions for every page.
// Each block checks that its elements exist, so one file works site-wide.

// ---------- Mega nav: open with the menu button, close with the X or Esc ----------
const menuBtn = document.querySelector(".menu-btn");
const megaNav = document.querySelector(".mega-nav");

function setMenu(open) {
  megaNav.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open);
  document.body.classList.toggle("nav-open", open);
  if (open) megaNav.querySelector(".mega-close").focus();
  else menuBtn.focus();
}

if (menuBtn && megaNav) {
  menuBtn.addEventListener("click", () => setMenu(true));
  megaNav.querySelector(".mega-close").addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !megaNav.hidden) setMenu(false);
  });
  // close when a link to a spot on the same page is chosen
  megaNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
}

// ---------- Quantity steppers (Shop + Cart) ----------
document.querySelectorAll(".qty").forEach((qty) => {
  const count = qty.querySelector(".qty-count");
  qty.querySelector(".qty-minus").addEventListener("click", () => {
    count.textContent = Math.max(1, Number(count.textContent) - 1);
    updateCart();
  });
  qty.querySelector(".qty-plus").addEventListener("click", () => {
    count.textContent = Number(count.textContent) + 1;
    updateCart();
  });
});

// ---------- Shop filters ----------
const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", b === btn && filter !== "all"));

    document.querySelectorAll(".product-grid").forEach((grid) => {
      const products = grid.querySelectorAll(".product");
      let shown = 0;
      products.forEach((p) => {
        const match = filter === "all" || p.dataset.category === filter;
        p.hidden = !match;
        // keep the stagger: every second visible card drops down
        p.classList.toggle("offset", match && shown % 2 === 1);
        if (match) shown++;
      });
      // hide the Merchandise heading when no merch is showing
      const section = grid.closest(".merch-section");
      if (section) section.hidden = shown === 0;
    });
  });
});

// ---------- Cart totals + remove ----------
function updateCart() {
  const items = document.querySelectorAll(".cart-item");
  if (!document.querySelector(".checkout")) return;

  let count = 0;
  let total = 0;
  items.forEach((item) => {
    const n = Number(item.querySelector(".qty-count").textContent);
    count += n;
    total += n * Number(item.dataset.price);
  });
  document.querySelector(".item-total").textContent = count;
  document.querySelector(".subtotal").textContent = "$" + total.toFixed(2);
}

document.querySelectorAll(".remove").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".cart-item").remove();
    if (!document.querySelector(".cart-item")) {
      window.location.href = "cart-empty.html";
    } else {
      updateCart();
    }
  });
});

updateCart();

// ---------- Booking calendar: pick a day and a time ----------
function ordinal(n) {
  if (n >= 11 && n <= 13) return n + "th";
  return n + ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
}

const days = document.querySelectorAll(".day:not(.other)");
days.forEach((day) => {
  day.addEventListener("click", () => {
    days.forEach((d) => d.setAttribute("aria-pressed", d === day));
    const text = "December " + ordinal(Number(day.dataset.day)) + ", 2026";
    document.querySelectorAll(".js-date").forEach((el) => (el.textContent = text));
  });
});

const times = document.querySelectorAll(".time");
times.forEach((time) => {
  time.addEventListener("click", () => {
    times.forEach((t) => t.setAttribute("aria-pressed", t === time));
    document.querySelectorAll(".js-time").forEach((el) => (el.textContent = time.textContent));
  });
});

// ---------- Forms: no server yet, so just say thanks ----------
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) note.hidden = false;
  });
});
