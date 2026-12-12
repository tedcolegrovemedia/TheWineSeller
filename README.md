# TheWineSeller

Static HTML/CSS/JS build of the TheWineSeller Figma design (1440px desktop frames).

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
- `js/main.js`: menu open/close, quantity steppers, shop filters, cart totals and remove, booking calendar date/time picking, and a thank-you note on form submit (no server yet).
- `images/`: assets exported from the Figma file.

## Fonts

The design uses **Benton Modern Display** and **Acumin Variable** from Adobe Fonts. Add your Adobe Fonts kit `<link>` in the `<head>` of each page (there's a comment marking the spot). Until then the pages fall back to Georgia/Helvetica.
