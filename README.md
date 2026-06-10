# Frontend Mentor - Rock, Paper, Scissors game

This is a solution to the [Rock, Paper, Scissors challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the game depending on their device's screen size
- Play Rock, Paper, Scissors against the computer
- Switch to the **Bonus mode** (Rock, Paper, Scissors, Lizard, Spock) via a toggle button
- See hover states for all interactive elements on the page
- Maintain a persistent score that is saved to `localStorage` (separate scores per mode)
- Reset the score to zero at any time
- View the rules of the current game mode in a modal dialog

### Screenshot

| ![Desktop — Original](./design/original/desktop-step-1.jpg) | ![Desktop — Bonus](./design/bonus/desktop-step-1-bonus.jpg) |
| :--: | :--: |
| Desktop — Original | Desktop — Bonus |

| ![Desktop — Result](./design/original/desktop-step-4-win.jpg) | ![Mobile — Original](./design/original/mobile-step-1.jpg) |
| :--: | :--: |
| Desktop — Result | Mobile |

### Links

- Solution URL: [Frontend Mentor](https://www.frontendmentor.io/solutions/rock-paper-scissors-game-XXXXXXXXXX)
- Live Site URL: [GitHub Pages](https://rahulpaul127.github.io/rock-paper-scissors-master/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (design tokens)
- CSS Flexbox & CSS Grid
- Responsive design (mobile-first breakpoints at 760px and 360px)
- Vanilla JavaScript — no frameworks or libraries
- `localStorage` for persistent score tracking
- Single-page architecture with dynamic DOM rendering

### Project structure

```
index.html       → Game markup, scoreboard, rules modal
style.css        → All styles, responsive breakpoints, animations
script.js        → Game logic, mode switching, score management
images/          → SVG icons (rock, paper, scissors, lizard, spock),
                   logos, background shapes, and rules diagrams
design/          → Reference designs (original & bonus modes)
```

### What I learned

During this project, I gained significant experience in several key areas:

- **Dynamic DOM rendering:** Instead of hard-coding each choice button in HTML, I generate the choice board dynamically from a configuration object. This made it trivial to support both the 3-choice and 5-choice game modes with the same rendering code.

```js
function renderBoard() {
  board.innerHTML = "";
  config.choices.forEach((choice) => {
    board.append(createChoice(choice, true));
  });
}
```

- **CSS-driven game piece design:** Each choice button is built entirely with CSS — the colored ring, inner white disc, inset shadows, and bottom drop shadow are all done with `box-shadow`, `border-radius`, and `linear-gradient`. No images are used for the button shapes themselves.

```css
.choice {
  background: linear-gradient(180deg, var(--choice-top) 0%, var(--choice-bottom) 100%);
  box-shadow:
    inset 0 calc(var(--choice-size) * -0.055) 0 rgba(0, 0, 0, 0.19),
    0 calc(var(--choice-size) * 0.035) 0 var(--choice-shadow),
    0 calc(var(--choice-size) * 0.07) calc(var(--choice-size) * 0.06) rgba(0, 0, 0, 0.22);
}
```

- **Runtime mode switching:** The game supports toggling between Original and Bonus modes without a page reload. Mode, config, score key, and all DOM elements are updated in place through a single `switchMode()` function.

- **Accessible modal dialog:** The rules modal implements proper focus trapping (Tab/Shift+Tab cycling), Escape-to-close, click-outside-to-close, and restores focus to the previously active element on close. It uses `role="dialog"`, `aria-modal`, and `aria-labelledby` for screen reader support.

- **Score persistence per mode:** Each game mode (`original` and `bonus`) stores its score separately in `localStorage` using namespaced keys, so switching modes preserves both scores independently.

### Continued development

- **Animations:** Add enter/exit transitions when switching between the choice board and the round results view.
- **Accessibility:** Add `prefers-reduced-motion` media query to disable or reduce animations for users who prefer less motion.
- **Sound effects:** Add optional audio feedback for picks and results.

## Author

- Frontend Mentor - [@rahulpaul127](https://www.frontendmentor.io/profile/rahulpaul127)
- Twitter - [@rahulpaul127](https://x.com/rahulpaul127)
