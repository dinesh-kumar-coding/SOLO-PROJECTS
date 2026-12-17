# Solo Project 10 — Digital Business Card

A personal business card built in React — photo, role, contact buttons, an about section, interests,
and a row of social links. My first project with components and a build step.

## Screenshot

<img src="./public/solo_project_10.png" alt="Digital Business Card" width="512px">

## What it does

- A single centred card on a photo background, 316px wide to match the design.
- **Email** and **LinkedIn** buttons that actually open — `mailto:` and a new tab.
- About and Interests sections written as reusable text blocks.
- A footer row of icon links to X, LeetCode, Instagram and GitHub.
- Icons come from Font Awesome, loaded from a CDN.

## Built with

| Tech | Used for |
|------|----------|
| React 19 | Four components composed into one card |
| Vite | Dev server and build tool |
| CSS3 | One stylesheet, BEM-ish class names, colours matched to the Figma file |
| Font Awesome | The envelope, LinkedIn and social icons |

## How it works

`App.jsx` does nothing but say what the card is made of, and in what order:

```jsx
export default function App() {
  return (
    <main className="card">
      <Info />
      <About />
      <Interests />
      <Footer />
    </main>
  );
}
```

Each of those four is its own file exporting one function that returns JSX:

```jsx
export default function About() {
  return (
    <section className="text-block">
      <h2 className="text-block--heading">About</h2>
      <p className="text-block--body">…</p>
    </section>
  );
}
```

**The image has to be imported, not linked.** Writing `src="../images/photo.png"` would break after a
build, because the file gets renamed and moved. Importing it lets Vite swap in the final URL:

```jsx
import photo from "../images/photo.png";

<img className="info--photo" src={photo} alt="Dinesh Kumar Puchala" />
```

And `index.jsx` is the single place the whole app attaches to the page:

```jsx
const root = createRoot(document.getElementById("root"))
root.render(<StrictMode><App /></StrictMode>)
```

## What I learned

- **A component is just a function that returns JSX** — and the name has to start with a capital letter.
- `export default` from each file, then `import` it where it's needed.
- **`className`, not `class`** — `class` is a reserved word in JavaScript.
- **Composition.** `App` holds no content of its own, only the order of the pieces. Splitting the
  card into four files makes each one small enough to read at a glance.
- **Importing an asset instead of linking it**, so the bundler can rewrite the path at build time.
- `createRoot` and `<StrictMode>` as the entry point, in place of writing HTML by hand.
- JSX comments are `{/* like this */}` — HTML comments don't work inside JSX.
- My first project with `npm install` and a dev server, rather than just opening a file.
- `target="_blank"` paired with `rel="noreferrer"` on external links.
- `aria-label` on icon-only links, so a screen reader has something to announce.

## Files

```
solo_project_10/
├── public/
│   └── favicon-portfolio.png     # Tab icon
├── src/
│   ├── components/
│   │   ├── Info.jsx              # Photo, name, role, Email + LinkedIn buttons
│   │   ├── About.jsx
│   │   ├── Interests.jsx
│   │   └── Footer.jsx            # Social icon links
│   ├── images/
│   │   ├── photo.png             # Card photo
│   │   └── background.jpg        # Page background
│   ├── App.jsx                   # Composes the four components
│   ├── index.jsx                 # Entry point
│   └── index.css                 # All the styling
├── index.html
├── package.json
└── vite.config.js
```

## Run it

This one can't be opened by double-clicking `index.html` — it needs to be installed and served:

```bash
cd solo_project_10
npm install
npm run dev
```

Vite prints a local URL (usually <http://localhost:5173>). Needs an internet connection for the
Google Font and Font Awesome icons.

To make a production build:

```bash
npm run build
npm run preview
```

## Possible improvements

- [ ] Move the about and interests text into props, so the components aren't hardcoded
- [ ] A dark/light toggle
- [ ] Make the card responsive instead of fixed at 316px
- [ ] Add a "Download CV" button
- [ ] Host the social links in an array and render them with `.map()`
