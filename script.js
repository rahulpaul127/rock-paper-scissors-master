    const GAME_MODES = {
      original: {
        choices: ["paper", "scissors", "rock"],
        logo: "./images/logo.svg",
        rules: "./images/image-rules.svg",
        board: "./images/bg-triangle.svg",
        label: "Rock Paper Scissors"
      },
      bonus: {
        choices: ["scissors", "spock", "paper", "lizard", "rock"],
        logo: "./images/logo-bonus.svg",
        rules: "./images/image-rules-bonus.svg",
        board: "./images/bg-pentagon.svg",
        label: "Rock Paper Scissors Lizard Spock"
      }
    };

    const CHOICES = {
      paper: {
        label: "Paper",
        icon: "./images/icon-paper.svg",
        beats: ["rock", "spock"]
      },
      scissors: {
        label: "Scissors",
        icon: "./images/icon-scissors.svg",
        beats: ["paper", "lizard"]
      },
      rock: {
        label: "Rock",
        icon: "./images/icon-rock.svg",
        beats: ["scissors", "lizard"]
      },
      lizard: {
        label: "Lizard",
        icon: "./images/icon-lizard.svg",
        beats: ["spock", "paper"]
      },
      spock: {
        label: "Spock",
        icon: "./images/icon-spock.svg",
        beats: ["scissors", "rock"]
      }
    };

    const params = new URLSearchParams(window.location.search);
    const requestedMode = params.get("mode");
    let mode = requestedMode === "bonus" || params.has("bonus") || window.location.hash.toLowerCase() === "#bonus"
      ? "bonus"
      : "original";
    let config = GAME_MODES[mode];
    let scoreKey = `frontend-mentor-rps-score-${mode}`;

    const app = document.querySelector(".app");
    const logo = document.querySelector(".scoreboard__logo");
    const scoreValue = document.getElementById("score");
    const board = document.getElementById("choice-board");
    const round = document.getElementById("round");
    const playerCard = document.getElementById("player-card");
    const houseCard = document.getElementById("house-card");
    const playerChoice = document.getElementById("player-choice");
    const houseChoice = document.getElementById("house-choice");
    const resultTitle = document.getElementById("result-title");
    const playAgain = document.getElementById("play-again");
    const gameStatus = document.getElementById("game-status");
    const rulesButton = document.getElementById("rules-button");
    const rulesModal = document.getElementById("rules-modal");
    const rulesClose = document.getElementById("rules-close");
    const rulesImage = document.getElementById("rules-image");
    const modeToggle = document.getElementById("mode-toggle");
    const modeToggleLabel = document.getElementById("mode-toggle-label");
    const scoreReset = document.getElementById("score-reset");

    let score = readScore();
    let timers = [];
    let previousFocus = null;

    setupMode();
    renderScore();
    renderBoard();
    updateToggleUI();

    playAgain.addEventListener("click", resetRound);
    rulesButton.addEventListener("click", openRules);
    rulesClose.addEventListener("click", closeRules);
    rulesModal.addEventListener("click", (event) => {
      if (event.target === rulesModal) closeRules();
    });
    modeToggle.addEventListener("click", switchMode);
    scoreReset.addEventListener("click", resetScore);
    document.addEventListener("keydown", handleGlobalKeydown);

    function switchMode() {
      clearTimers();
      mode = mode === "original" ? "bonus" : "original";
      config = GAME_MODES[mode];
      scoreKey = `frontend-mentor-rps-score-${mode}`;
      score = readScore();
      setupMode();
      renderScore();
      renderBoard();
      updateToggleUI();
    }

    function resetScore() {
      score = 0;
      renderScore();
      saveScore();
      resetRound();
    }

    function updateToggleUI() {
      if (mode === "bonus") {
        modeToggle.classList.add("is-active");
        modeToggleLabel.textContent = "Original";
        modeToggle.setAttribute("aria-label", "Switch to Original mode");
      } else {
        modeToggle.classList.remove("is-active");
        modeToggleLabel.textContent = "Bonus Mode";
        modeToggle.setAttribute("aria-label", "Switch to Bonus mode with Lizard and Spock");
      }
    }

    function setupMode() {
      document.documentElement.dataset.mode = mode;
      app.dataset.mode = mode;
      board.dataset.mode = mode;
      board.style.setProperty("--board-image", `url("${config.board}")`);
      logo.src = config.logo;
      logo.alt = config.label;
      rulesImage.src = config.rules;
    }

    function readScore() {
      try {
        const stored = window.localStorage.getItem(scoreKey);
        if (stored === null) return 12;
        const parsed = Number.parseInt(stored, 10);
        return Number.isFinite(parsed) ? parsed : 12;
      } catch {
        return 12;
      }
    }

    function saveScore() {
      try {
        window.localStorage.setItem(scoreKey, String(score));
      } catch {
        // The game remains playable if storage is unavailable.
      }
    }

    function renderScore() {
      scoreValue.textContent = String(score);
    }

    function renderBoard() {
      board.innerHTML = "";
      config.choices.forEach((choice) => {
        board.append(createChoice(choice, true));
      });
      board.hidden = false;
      round.hidden = true;
      round.classList.remove("has-result");
    }

    function createChoice(choice, interactive = false) {
      const element = document.createElement(interactive ? "button" : "div");
      element.className = `choice choice--${choice}`;

      if (interactive) {
        element.type = "button";
        element.setAttribute("aria-label", `Pick ${CHOICES[choice].label}`);
        element.addEventListener("click", () => startRound(choice));
      } else {
        element.setAttribute("role", "img");
        element.setAttribute("aria-label", CHOICES[choice].label);
      }

      const icon = document.createElement("img");
      icon.className = "choice__icon";
      icon.src = CHOICES[choice].icon;
      icon.alt = "";
      element.append(icon);

      return element;
    }

    function startRound(player) {
      clearTimers();
      board.hidden = true;
      round.hidden = false;
      round.classList.remove("has-result");
      playerCard.classList.remove("is-winner");
      houseCard.classList.remove("is-winner");
      playerChoice.replaceChildren(createChoice(player));
      houseChoice.replaceChildren(createPlaceholder());
      gameStatus.textContent = `You picked ${CHOICES[player].label}. The house is choosing.`;

      timers.push(window.setTimeout(() => {
        const house = pickHouseChoice();
        houseChoice.replaceChildren(createChoice(house));
        gameStatus.textContent = `The house picked ${CHOICES[house].label}.`;

        timers.push(window.setTimeout(() => {
          revealResult(player, house);
        }, 620));
      }, 720));
    }

    function createPlaceholder() {
      const placeholder = document.createElement("div");
      placeholder.className = "house-placeholder";
      placeholder.setAttribute("aria-label", "The house is choosing");
      placeholder.setAttribute("role", "status");
      return placeholder;
    }

    function pickHouseChoice() {
      const index = Math.floor(Math.random() * config.choices.length);
      return config.choices[index];
    }

    function revealResult(player, house) {
      const result = getResult(player, house);

      if (result === "win") {
        score += 1;
        playerCard.classList.add("is-winner");
        resultTitle.textContent = "You Win";
      } else if (result === "lose") {
        score -= 1;
        houseCard.classList.add("is-winner");
        resultTitle.textContent = "You Lose";
      } else {
        resultTitle.textContent = "Draw";
      }

      round.classList.add("has-result");
      renderScore();
      saveScore();
      gameStatus.textContent = result === "draw"
        ? "The round is a draw."
        : `${resultTitle.textContent}. Your score is now ${score}.`;
    }

    function getResult(player, house) {
      if (player === house) return "draw";
      return CHOICES[player].beats.includes(house) ? "win" : "lose";
    }

    function resetRound() {
      clearTimers();
      playerCard.classList.remove("is-winner");
      houseCard.classList.remove("is-winner");
      gameStatus.textContent = `Choose ${config.choices.map((choice) => CHOICES[choice].label).join(", ")}.`;
      renderBoard();
    }

    function clearTimers() {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers = [];
    }

    function openRules() {
      previousFocus = document.activeElement;
      rulesModal.hidden = false;
      rulesClose.focus();
    }

    function closeRules() {
      rulesModal.hidden = true;
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    }

    function handleGlobalKeydown(event) {
      if (rulesModal.hidden) return;

      if (event.key === "Escape") {
        closeRules();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = rulesModal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
