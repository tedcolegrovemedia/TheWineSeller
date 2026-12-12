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
- `js/main.js`: menu open/close, quantity steppers, shop filters, cart totals and remove, booking calendar date/time picking, and a thank-you note on form submit (no server yet).
- `images/`: assets exported from the Figma file.

## Responsive

- **1440px and wider:** the Figma design at full size, centered.
- **900px to 1440px:** the same layout, scaled down. Every size in the stylesheet is written as `calc(N * var(--u))`, where `N` is the pixel value from Figma and `--u` shrinks with the window.
- **Under 900px:** a one-column phone layout (section 10 of `style.css`). The bottle collages keep their desktop arrangement and scale to the screen width; the Shop grid drops to two columns.

## Fonts

The design uses **Benton Modern Display** and **Acumin Variable** from Adobe Fonts. Add your Adobe Fonts kit `<link>` in the `<head>` of each page (there's a comment marking the spot). Until then the pages fall back to Georgia/Helvetica.
