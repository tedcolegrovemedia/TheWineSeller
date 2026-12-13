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
// On the Shop they pick how many to add; in the Cart they change the order.
function setupStepper(qty, onChange) {
  const count = qty.querySelector(".qty-count");
  qty.querySelector(".qty-minus").addEventListener("click", () => {
    count.textContent = Math.max(1, Number(count.textContent) - 1);
    if (onChange) onChange(Number(count.textContent));
  });
  qty.querySelector(".qty-plus").addEventListener("click", () => {
    count.textContent = Number(count.textContent) + 1;
    if (onChange) onChange(Number(count.textContent));
  });
}

document.querySelectorAll(".product .qty").forEach((qty) => setupStepper(qty));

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


// ---------- Cart ----------
// The cart is saved in the browser (localStorage), so it stays put
// as you move between pages. Each item: { id, name, price, img, kind, href, qty }.
const CART_KEY = "wineseller-cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBadge();
}

function addToCart(data, qty) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === data.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: data.id,
      name: data.name,
      price: Number(data.price),
      img: data.img,
      kind: data.kind,
      href: data.href,
      qty: qty,
    });
  }
  saveCart(cart);
}

// The Shop's cart icon is a wine glass that fills up as the cart does.
// The three glasses are the icon components in the Figma file:
// empty outline, partly poured, and full.
const GLASS_FULL_AT = 3; // items needed for a full glass

function glassFor(count) {
  if (count === 0) return "images/cart-glass-empty.svg";
  if (count < GLASS_FULL_AT) return "images/cart-glass-half.svg";
  return "images/cart-glass-full.svg";
}

// the glass and the little number on the Shop's cart icon
function updateBadge() {
  const badge = document.querySelector(".cart-count");
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = count;
  badge.hidden = count === 0;
  badge.closest(".cart-link").setAttribute("aria-label", "Cart, " + count + " items");
  document.querySelector(".cart-glass").src = glassFor(count);
}

// "Add to Cart" buttons on the Shop cards and the product pages
document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product");
    const qty = card ? Number(card.querySelector(".qty-count").textContent) : 1;
    addToCart(btn.dataset, qty);

    if (btn.dataset.go) {
      window.location.href = btn.dataset.go;
      return;
    }
    // reset the stepper and say it worked
    if (card) card.querySelector(".qty-count").textContent = 1;
    btn.textContent = "Added!";
    setTimeout(() => (btn.textContent = "Add to Cart"), 1500);
  });
});

updateBadge();

// ----- Cart page: build the list from the saved cart -----
const cartList = document.querySelector(".cart-items");

function cartItemHTML(item) {
  const name = item.href ? '<a href="' + item.href + '">' + item.name + "</a>" : item.name;
  return (
    '<li class="cart-item cart-item--' + item.kind + '" data-id="' + item.id + '">' +
    '<div class="cart-img"><img src="' + item.img + '" alt=""></div>' +
    "<h2>" + name + "</h2>" +
    '<p class="cart-price">$' + item.price + "</p>" +
    '<div class="qty">' +
    '<button class="qty-minus" type="button" aria-label="Decrease quantity"></button>' +
    '<span class="qty-count">' + item.qty + "</span>" +
    '<button class="qty-plus" type="button" aria-label="Increase quantity"></button>' +
    "</div>" +
    '<button class="remove" type="button" aria-label="Remove ' + item.name + '"></button>' +
    "</li>"
  );
}

function updateTotals() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  document.querySelector(".item-total").textContent = count;
  document.querySelector(".subtotal").textContent = "$" + total.toFixed(2);
}

if (cartList) {
  const cart = getCart();
  if (cart.length === 0) {
    window.location.replace("cart-empty.html");
  }
  cartList.innerHTML = cart.map(cartItemHTML).join("");

  cartList.querySelectorAll(".cart-item").forEach((li) => {
    const id = li.dataset.id;

    setupStepper(li.querySelector(".qty"), (qty) => {
      const cart = getCart();
      cart.find((item) => item.id === id).qty = qty;
      saveCart(cart);
      updateTotals();
    });

    li.querySelector(".remove").addEventListener("click", () => {
      saveCart(getCart().filter((item) => item.id !== id));
      li.remove();
      if (getCart().length === 0) window.location.href = "cart-empty.html";
      else updateTotals();
    });
  });

  updateTotals();

  // Complete Order: empty the cart (there's no payment step yet)
  document.querySelector(".checkout").addEventListener("submit", () => {
    saveCart([]);
    cartList.innerHTML = "";
    updateTotals();
  });
}

// ---------- Booking calendar ----------
// Point at a day (hover, tap, or Tab to it) and the "Date Chosen" card
// pops up beside it. Picking a time books that day and time, fills in
// "Your Tasting Details", closes the card, and scrolls down to the form.
// On phones the card sits under the calendar instead of popping up.
function ordinal(n) {
  if (n >= 11 && n <= 13) return n + "th";
  return n + ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
}

function dateText(day) {
  return "December " + ordinal(Number(day)) + ", 2026";
}

const calendar = document.querySelector(".calendar");
const card = document.querySelector(".date-chosen");

if (calendar && card) {
  const days = calendar.querySelectorAll(".day:not(.other)");
  const times = card.querySelectorAll(".time");
  const phone = window.matchMedia("(max-width: 899px)");
  let booked = { day: "14", time: "2:00 PM" };
  let closeTimer;

  // put the card beside the day, flipping left/up near the edges
  function placeCard(day) {
    if (phone.matches) return;
    const panel = calendar.getBoundingClientRect();
    const d = day.getBoundingClientRect();
    const overlap = d.width * 0.25;
    let left = d.right - overlap - panel.left - calendar.clientLeft;
    if (left + card.offsetWidth > calendar.clientWidth) {
      left = d.left + overlap - card.offsetWidth - panel.left - calendar.clientLeft;
    }
    let top = d.top + d.height / 2 - panel.top - calendar.clientTop;
    if (top + card.offsetHeight > calendar.clientHeight + d.height) {
      top = top - card.offsetHeight;
    }
    card.style.left = left + "px";
    card.style.top = top + "px";
  }

  function openCard(day) {
    clearTimeout(closeTimer);
    card.dataset.day = day.dataset.day;
    card.querySelector(".js-card-date").textContent = dateText(day.dataset.day);
    // only show a time as picked if this is the day that's booked
    times.forEach((t) =>
      t.setAttribute("aria-pressed", day.dataset.day === booked.day && t.textContent === booked.time)
    );
    card.classList.add("is-open");
    placeCard(day);
  }

  function closeSoon() {
    if (phone.matches) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => card.classList.remove("is-open"), 200);
  }

  days.forEach((day) => {
    day.addEventListener("mouseenter", () => openCard(day));
    day.addEventListener("focus", () => openCard(day));
    day.addEventListener("click", () => openCard(day));
    day.addEventListener("mouseleave", closeSoon);
  });

  // keep the card open while the pointer or keyboard focus is on it
  card.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  card.addEventListener("mouseleave", closeSoon);
  card.addEventListener("focusin", () => clearTimeout(closeTimer));
  calendar.addEventListener("focusout", (e) => {
    if (!calendar.contains(e.relatedTarget)) closeSoon();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && card.classList.contains("is-open")) card.classList.remove("is-open");
  });

  // picking a time books the day shown on the card
  times.forEach((time) => {
    time.addEventListener("click", () => {
      booked = { day: card.dataset.day, time: time.textContent };
      days.forEach((d) => d.setAttribute("aria-pressed", d.dataset.day === booked.day));
      times.forEach((t) => t.setAttribute("aria-pressed", t === time));
      document.querySelectorAll(".js-date").forEach((el) => (el.textContent = dateText(booked.day)));
      document.querySelectorAll(".js-time").forEach((el) => (el.textContent = booked.time));
      if (!phone.matches) card.classList.remove("is-open");

      // take them down to the form to finish booking
      const details = document.querySelector(".details");
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      details.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      details.querySelector("input").focus({ preventScroll: true });
    });
  });

  card.dataset.day = booked.day;
}

// ---------- Forms: no server yet, so just say thanks ----------
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) note.hidden = false;
  });
});
