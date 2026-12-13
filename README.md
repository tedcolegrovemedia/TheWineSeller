# TheWineSeller

Static HTML/CSS/JS build of the TheWineSeller Figma design (1440px desktop frames), made responsive.

## Pages

| File | Figma frame |
| --- | --- |
| `index.html` | Home |
| `about.html` | About |
| `menu.html` | Menu/Store |
| `cart.html` | Cart_Items |
| `cart-empty.html` | Cart_Empty |
| `cabernet-sauvignon.html` | Cab_Sav |
| `pinot-noir.html` | Pinot |
| `contact.html` | Contact |
| `booking.html` | Booking |

The MegaNav frame is the full-screen menu that opens from the menu button on every page.

## How it's built

- `css/style.css`: one stylesheet, split into numbered sections by page. Grid for page layout, flexbox for single rows. The overlapping bottle collages use `position: absolute` inside a `position: relative` box.
- `js/main.js`: menu open/close, quantity steppers, shop filters, the cart, booking calendar date/time picking, and a thank-you note on form submit (no server yet).

## Cart

- Each Shop card has an **Add to Cart** button under the price (not in the Figma file; added so the Shop works). It adds the quantity picked with the − / + stepper. The cart icon is a wine glass that fills as the cart does, using the three glass icons in the Figma file: empty outline (no items), partly poured (1–2 items), full (3 or more; change `GLASS_FULL_AT` in `main.js`). The badge shows the item count.
- **Add to Cart** on the Cabernet Sauvignon and Pinot Noir pages adds one bottle and opens the cart.
- The cart is saved in the browser with `localStorage`, so it stays filled as you move between pages and after a reload. The Cart page builds its list from it; changing a quantity or removing an item updates the saved cart and the totals.
- An empty cart sends you to `cart-empty.html`. **Complete Order** empties the cart (there's no payment step).
- `images/`: assets exported from the Figma file.

## Responsive

- **1440px and wider:** the Figma design at full size, centered.
- **900px to 1440px:** the same layout, scaled down. Every size in the stylesheet is written as `calc(N * var(--u))`, where `N` is the pixel value from Figma and `--u` shrinks with the window.
- **Under 900px:** a one-column phone layout (section 10 of `style.css`). The bottle collages keep their desktop arrangement and scale to the screen width; the Shop grid drops to two columns.

## Booking calendar

- Point at a day (hover, tap, or Tab to it) and the **Date Chosen** card pops up beside it, flipping left or up near the edges of the calendar.
- Picking a time books that day and time: the day gets the beige outline, **Your Tasting Details** updates, the card closes, and the page scrolls down to the form with the cursor in **Full Name**. Moving the pointer away or pressing Esc also closes it.
- On phones the card sits under the calendar and is always visible; tap a day, then a time.
- The booked day shows its time along the bottom of its square.
- **Availability** follows the store hours on the Contact page: Mondays are closed, and Sundays only offer 12, 1 and 2 PM. On top of that, `main.js` randomly marks some times as taken (crossed out, can't be picked) and some days as fully booked. The randomness is seeded by the date, so a day's openings stay the same on every reload. Tune it with `OPEN_CHANCE` and `FULL_CHANCE`.
- The design's preselected date (Dec 14) is a Monday, so the page starts on Tuesday, Dec 15 at 2:00 PM instead.

## Contact form

The form on `contact.html` sends through the ART 346 class back end, following `STUDENT-AI-GUIDE.md`:

- It posts to `form/contact.php` and loads `form/contact.js` (the guide's script, unchanged).
- It sends exactly four fields: `name`, `email`, `note` (the message) and `website` (a hidden spam trap). The design's **Subject** box was removed, because the server rejects any extra field. Don't add fields or put a `name` on the button.
- `contact.php` and the `contact-private/` folder come from the instructor and aren't in this repo. Put them in `form/`, set your email as `to_email` in `form/contact-private/config.php`, and don't edit anything else there.
- It only sends from the class server: upload the whole site to `https://students.moravianinteractive.com/fall2026/YOUR-USERNAME/`, including the hidden `form/contact-private/.htaccess`, and test there. GitHub Pages and Live Server can't run PHP, so the form shows an error there.
- The Booking and Cart forms still only show a thank-you note; the class back end only handles the contact form's four fields.

## Fonts

Every page loads the Adobe Fonts kit `https://use.typekit.net/per0jum.css`:

- **Benton Modern Display** (headings): regular and bold, plus condensed, compressed and extra-compressed.
- **Acumin Pro** (body text): regular and bold.

The kit has no Ultra (900) weight, so the menu's current-page link uses the bold italic. Adding a font to the kit in Adobe Fonts doesn't change the link.
