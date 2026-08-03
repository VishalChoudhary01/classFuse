

# ClassFuse

**Multiline in. One line out.**

ClassFuse is a fast, lightweight Tailwind CSS class formatter that turns messy multiline utility classes into one clean, copy-ready string.

Built for developers who frequently work with Tailwind CSS, AI-generated UI code, and large `className` blocks.

---

##  What ClassFuse Does

Turn this:

```jsx
className="
  absolute
  -right-[20%]
  top-[8%]
  h-[65vw]
  w-[65vw]
  rounded-full
  bg-red-500
  blur-[80px]
  max-md:-right-[55%]
  [&>span]:text-white
"
````

Into this:

```jsx
absolute -right-[20%] top-[8%] h-[65vw] w-[65vw] rounded-full bg-red-500 blur-[80px] max-md:-right-[55%] [&>span]:text-white
```

Paste your classes, get the formatted result instantly, and copy it with one click.

---

## Why ClassFuse?

Modern Tailwind workflows often produce long multiline class strings.

This becomes even more common when working with:

* AI coding assistants
* Generated React components
* Next.js projects
* Large responsive layouts
* Complex Tailwind variants
* Arbitrary values
* Dark mode utilities

The classes themselves aren't necessarily messy — they're simply spread across multiple lines.

ClassFuse removes unnecessary whitespace and gives you one clean class string without changing the Tailwind utilities themselves.

---

## Features

* **Multiline → One-line** — Converts multiline Tailwind utilities into a single clean string.
* **Instant formatting** — The result updates immediately while you type or paste.
* **One-click copy** — Copy the formatted class string directly to your clipboard.
* **Class counter** — See how many utility classes are currently present.
* **Quick clear** — Clear the editor using the Clear button or double-click the editor.
* **Smooth interactions** — Motion-based transitions, word reveals, feedback states, and micro-interactions.
* **Dark & light themes** — Designed for both themes with a consistent ClassFuse design system.
* **Tailwind syntax friendly** — Works with responsive variants, dark mode, arbitrary values, selectors, and complex utility classes.
* **Responsive** — Works across desktop, tablet, and mobile layouts.
* **No account required** — Open the formatter and start using it.

---

## Built for AI-Assisted Development

AI coding tools frequently generate Tailwind classes in multiline formats for readability.

For example:

```jsx
<div
  className="
    flex
    items-center
    justify-between
    gap-4
    rounded-xl
    border
    border-zinc-200
    bg-white
    px-5
    py-3
    dark:border-zinc-800
    dark:bg-zinc-950
  "
>
```

When you want a compact `className`, manually removing every line break and extra space is unnecessary work.

ClassFuse turns it into:

```jsx
<div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-3 dark:border-zinc-800 dark:bg-zinc-950">
```

A tiny workflow improvement that becomes useful when you do it repeatedly.

---

## Tech Stack

ClassFuse is built with:

* **Next.js**
* **React**
* **JavaScript**
* **Tailwind CSS**
* **Motion**
* **Lenis**
* **React Icons**

---

## How It Works

ClassFuse intentionally keeps the core transformation simple.

The input is trimmed and consecutive whitespace — including line breaks, tabs, and multiple spaces — is normalized into a single space.

Conceptually:

```js
const output = input.trim().replace(/\s+/g, " ");
```

No unnecessary transformation of your Tailwind utilities.

```text
Multiline classes
       ↓
Normalize whitespace
       ↓
One clean line
       ↓
Copy
```

---

## Supported Tailwind Syntax

ClassFuse works with common Tailwind patterns including:

```txt
flex
items-center
md:grid-cols-2
dark:bg-zinc-950
hover:text-green-500
-right-[20%]
blur-[80px]
max-md:-right-[55%]
[&>span]:text-white
```

Since ClassFuse focuses on whitespace normalization rather than rewriting utilities, complex Tailwind syntax remains intact.

---

## Getting Started

Clone the repository:

```bash
git clone <your-repository-url>
```

Move into the project:

```bash
cd classfuse
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open:

```txt
http://localhost:3000
```

---

## Project Structure

```txt
app/
├── components/
│   ├── landing/
│   │   └── sections/
│   ├── UI/
│   ├── InputEditor.jsx
│   ├── OutputEditor.jsx
│   └── CopyToast.jsx
│
├── globals.css
├── layout.jsx
└── page.jsx

public/
└── images/
```


## Interaction Design

ClassFuse uses motion intentionally rather than decorating every element.

Interactions include:

* Smooth Lenis page scrolling
* Scroll-based landing page transformations
* Word-by-word blur-to-sharp output animation
* Animated copy feedback
* Clear-editor transitions
* Hover and press micro-interactions
* Theme transitions
* Reveal-style footer

The goal is to keep the actual formatter fast while giving the surrounding product experience a polished SaaS feel.

---

## Roadmap

Potential future improvements include:

* Smarter class formatting options
* Duplicate utility detection
* Tailwind class conflict detection
* Class sorting
* Keyboard shortcuts
* Formatting history
* Shareable formatted snippets
* Additional developer workflow utilities

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

If you find an issue or have an idea that could improve the Tailwind workflow, feel free to open an issue or submit a pull request.

---

## License

Add the appropriate license for the project before public distribution.

---

## ClassFuse

**Less whitespace. More building.**

Built for cleaner Tailwind workflows.

```

One content decision I made deliberately: I **wouldn't claim ClassFuse prevents Next.js hydration errors or improves tree-shaking** in the README. Converting whitespace in a static Tailwind `className` is useful for cleanliness and workflow, but by itself it doesn't generally fix hydration or tree-shaking problems. Keeping that claim out makes the project sound more technically credible.

