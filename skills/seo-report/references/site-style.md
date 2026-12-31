# Site style

The HTML report uses the look of the user's site, so an agency can send it to the client without changes.

## Find the values

If `reports.style` in `preferences.md` has values, use them. If it is empty and `core/style.md` exists (Miracle Core brand style), fill it from the brand style. Do not read the site again:
- `brand_color`: the `brand` color. `font_stack`: the `body` font. `logo_url`: the logo address.
- Do not use a color, font or logo whose status is `outdated`. Use a `draft` value, and tell the user in one line.
- Do the "Contrast check" below for `brand_ink`. For a missing value, use the table below.

Else read the site:

Get the HTML of the home page with your web fetch tool. Find these values:

| Template field | Where to find it | Fallback |
|---|---|---|
| `brand_color` | See "Brand color" below. | `#1f4fd1` |
| `brand_ink` | See "Contrast check" below. | `#ffffff` |
| `font_stack` | the first `font-family` of `body` in the site CSS, followed by `system-ui, sans-serif`. If the value is a CSS variable (`var(--...)`), use the value of that variable. | `system-ui, sans-serif` |
| `logo_url` | the `src` of an `<img>` inside `<header>` or `<nav>`. Prefer the one with "logo" in its class, ID, alt or file name; on WordPress, prefer the class `custom-logo`. Else use the `<img>` inside the link to the home page (`href="/"` or the domain). Never use an image of a menu item or a dropdown menu. Never use an image outside the header: logos of partners or insurers can be in the body. If the logo is an inline `<svg>` or text only, leave it empty. Do not use `og:image`: it is often a social banner. | empty |
| `site_name` | `og:site_name`; else the brand name in `business.md` | the domain |

If your tool cannot read the HTML head (for example, the site sends a bot challenge, or the tool gives Markdown only), use the fallbacks. Tell the user, and offer to use colors that the user gives.

Make the template field `logo_img` from `logo_url`: `<img src="<absolute URL>" alt="<label for the logo in the user's language, with the site name>">`. If `logo_url` is empty, `logo_img` is empty. Do not embed the image file.

## Brand color

Try these sources in sequence. Use the first color that is not near white, near black, grey or a light tint (cream, beige, pale blue):

1. `<meta name="theme-color" content="...">`.
2. The background color of the main button (`.btn`, `button`, the "add to cart" button, or the call-to-action link in the header). Use a fill color, not a border color.
3. The main color of the logo: the `fill` of an inline `<svg>` logo, or the color of the logo text in the header.
4. A CSS variable with "primary", "brand" or "accent" in its name. Use it only when the page uses it for a visible part: the buttons, the links of the header, or the header background.

A theme or a site builder sets default colors. They stay in the CSS when the owner did not change them, and the page often does not use them. So a color of step 4 that no button, link or header uses is a default, not the brand. If 2 sources give different colors, use the color of the button or the logo. Round 10 evidence (2026-12-07): a GeneratePress shop had `--accent: #1e73be` (the theme default), but its buttons and logo were burgundy (`#6f2c3f`).

Notes for site builders:
- Fetch the theme CSS files. On Webflow, skip the `*.shared.*.css` file; the theme colors are in the next file.
- On Framer, the colors are `--token-<id>` variables in the `body` rule. Take the first saturated color.
- On Elementor, ignore the default kit colors `#6EC1E4`, `#54595F`, `#7A7A7A` and `#61CE70`. They are not the brand.
- On the WordPress theme Astra, `--ast-global-color-0` is the primary color.
- On the WordPress theme GeneratePress, the global colors (`--accent`, `--contrast`) are in the inline `generate-style` CSS or in a separate CSS file of the customizer. Fetch that file if the HTML does not have them. Its default `--accent` is `#1e73be`. Do not use it when the buttons have another color.
- On Squarespace, the colors are `--accent-hsl`, `--darkAccent-hsl` and `--lightAccent-hsl` in the site CSS file (`static1.squarespace.com/static/versioned-site-css/...`). They are bare values `H,S%,L%`. Read them as `hsl(H,S%,L%)`.
- If a color value is a CSS variable (`var(--...)`), find the value of that variable.

Convert `rgb()`, `hsl()` and 3-digit hex values to 6-digit hex.

A color is near white when its relative luminance is more than 0.85. It is near black when its luminance is less than 0.02. It is grey when its red, green and blue values differ by less than 16. A light tint has a relative luminance of more than 0.6. Its highest and lowest of red, green and blue differ by less than 64. A near-white header on a white page has no visible header.

## Contrast check

The text on `brand_color` must be easy to read. Calculate the relative luminance of `brand_color` with the WCAG formula. If it is more than 0.179, use `#000000` for `brand_ink`. Else use `#ffffff`. At 0.179, black and white text give the same contrast. This rule gives a contrast of 4.5:1 or more for each color.

Examples: `#ff8800` gets `#000000` (7.9:1, white gives 2.4:1). `#ed1c24` gets `#000000` (4.8:1, white gives 4.4:1). `#1f4fd1` gets `#ffffff` (6.8:1).

## Save the style

Write the values to `preferences.md` under `reports.style`, so the next report does not read the site again. The user can change them there.

```yaml
reports:
  style:
    brand_color: "#0a7f5a"
    font_stack: "Inter, system-ui, sans-serif"
    logo_url: "https://example.com/logo.svg"
```
