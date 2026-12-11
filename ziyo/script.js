const rows = 10;
const cols = 10;
const INITIAL_HINTS = 3;
const BONUS_STEP = 5; // Har 5 ta topilgan so'zga +1 podskaska

const wordsData = [
  {
    id: "word-1",
    orderNum: 1,
    num: "1",
    dir: "across",
    dirLabel: "GORIZONTAL",
    clue: "Sun'iy intellekt va backendda eng mashhur dasturlash tillaridan biri (6 harf)",
    cells: [
      [1, 1, "P", "1"],
      [1, 2, "Y", null],
      [1, 3, "T", null],
      [1, 4, "H", null],
      [1, 5, "O", null],
      [1, 6, "N", null]
    ]
  },
  {
    id: "word-2",
    orderNum: 2,
    num: "2",
    dir: "down",
    dirLabel: "VERTIKAL",
    clue: "Yulduz atrofida aylanuvchi yirik osmon jismi — sayyora (inglizcha, 6 harf)",
    cells: [
      [1, 1, "P", null],
      [2, 1, "L", "2"],
      [3, 1, "A", null],
      [4, 1, "N", null],
      [5, 1, "E", null],
      [6, 1, "T", null]
    ]
  },
  {
    id: "word-3",
    orderNum: 3,
    num: "3",
    dir: "down",
    dirLabel: "VERTIKAL",
    clue: "Erishish yoki ko'zlangan asosiy maqsad (inglizcha, 6 harf)",
    cells: [
      [1, 3, "T", null],
      [2, 3, "A", null],
      [3, 3, "R", "3"],
      [4, 3, "G", null],
      [5, 3, "E", null],
      [6, 3, "T", null]
    ]
  },
  {
    id: "word-4",
    orderNum: 4,
    num: "4",
    dir: "across",
    dirLabel: "GORIZONTAL",
    clue: "Tarmoq paketlarini manzilga yo'naltiruvchi qurilma (6 harf)",
    cells: [
      [3, 3, "R", null],
      [3, 4, "O", "4"],
      [3, 5, "U", null],
      [3, 6, "T", null],
      [3, 7, "E", null],
      [3, 8, "R", null]
    ]
  },
  {
    id: "word-5",
    orderNum: 5,
    num: "5",
    dir: "down",
    dirLabel: "VERTIKAL",
    clue: "Dastur yoki o'yinning asosiy ishlovchi dvigateli (inglizcha, 6 harf)",
    cells: [
      [3, 7, "E", null],
      [4, 7, "N", "5"],
      [5, 7, "G", null],
      [6, 7, "I", null],
      [7, 7, "N", null],
      [8, 7, "E", null]
    ]
  },
  {
    id: "word-6",
    orderNum: 6,
    num: "6",
    dir: "across",
    dirLabel: "GORIZONTAL",
    clue: "Saylash yoki tanlash ma'nosini bildiruvchi inglizcha so'z (5 harf)",
    cells: [
      [5, 1, "E", null],
      [5, 2, "L", "6"],
      [5, 3, "E", null],
      [5, 4, "C", null],
      [5, 5, "T", null]
    ]
  },
  {
    id: "word-7",
    orderNum: 7,
    num: "7",
    dir: "down",
    dirLabel: "VERTIKAL",
    clue: "Internet orqali masofaviy saqlash — bulut (inglizcha, 5 harf)",
    cells: [
      [5, 4, "C", null],
      [6, 4, "L", "7"],
      [7, 4, "O", null],
      [8, 4, "U", null],
      [9, 4, "D", null]
    ]
  },
  {
    id: "word-8",
    orderNum: 8,
    num: "8",
    dir: "across",
    dirLabel: "GORIZONTAL",
    clue: "Fayl yoki oynani ochadi (inglizcha fe'l, 5 harf)",
    cells: [
      [7, 4, "O", null],
      [7, 5, "P", "8"],
      [7, 6, "E", null],
      [7, 7, "N", null],
      [7, 8, "S", null]
    ]
  },
  {
    id: "word-9",
    orderNum: 9,
    num: "9",
    dir: "down",
    dirLabel: "VERTIKAL",
    clue: "Yuqoridagi ochiq osmon (inglizcha, 3 harf)",
    cells: [
      [7, 8, "S", null],
      [8, 8, "K", "9"],
      [9, 8, "Y", null]
    ]
  },
  {
    id: "word-10",
    orderNum: 10,
    num: "10",
    dir: "across",
    dirLabel: "GORIZONTAL",
    clue: "Mashhur gul nomi — moychechak/romashka (inglizcha, 5 harf)",
    cells: [
      [9, 4, "D", null],
      [9, 5, "A", "10"],
      [9, 6, "I", null],
      [9, 7, "S", null],
      [9, 8, "Y", null]
    ]
  }
];

const gridEl = document.getElementById("grid");
const acrossListEl = document.getElementById("across-list");
const downListEl = document.getElementById("down-list");
const statusEl = document.getElementById("status");
const progressTextEl = document.getElementById("progress-text");
const hintsTextEl = document.getElementById("hints-text");
const btnHintCountEl = document.getElementById("btn-hint-count");
const timerTextEl = document.getElementById("timer-text");
const activeClueTagEl = document.getElementById("active-clue-tag");
const activeClueTextEl = document.getElementById("active-clue-text");
const confettiLayerEl = document.getElementById("confetti-layer");
const victoryModalEl = document.getElementById("victory-modal");
const victoryTimeEl = document.getElementById("victory-time");
const pausedOverlayEl = document.getElementById("paused-overlay");
const pausedClueTitleEl = document.getElementById("paused-clue-title");
const pausedClueDescEl = document.getElementById("paused-clue-desc");

const cluesAllWrapperEl = document.getElementById("clues-all-wrapper");
const cluesStoppedWrapperEl = document.getElementById("clues-stopped-wrapper");
const stoppedSingleClueEl = document.getElementById("stopped-single-clue");

const btnStop = document.getElementById("btn-stop");
const btnStart = document.getElementById("btn-start");
const btnResumeOverlay = document.getElementById("btn-resume-overlay");
const btnHint = document.getElementById("btn-hint");

const inputsMap = {};
const cellDivsMap = {};
const clueItemsMap = {};
const solvedWordIds = new Set();

let currentWordIndex = 0;
let elapsedSeconds = 0;
let timerInterval = null;
let isPaused = false;
let celebrationTriggered = false;

let hintsRemaining = INITIAL_HINTS;
let awardedMilestonesCount = 0; // Necha marta 5 ta so'z uchun +1 podskaska berilgani

function getKey(r, c) {
  return `${r}-${c}`;
}

function formatTime(totalSec) {
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateHintsUI() {
  hintsTextEl.textContent = String(hintsRemaining);
  btnHintCountEl.textContent = String(hintsRemaining);
  btnHint.disabled = isPaused || hintsRemaining <= 0 || solvedWordIds.size >= wordsData.length;
}

function awardFiveWordHintsIfEligible() {
  const totalMilestonesReached = Math.floor(solvedWordIds.size / BONUS_STEP);
  if (totalMilestonesReached > awardedMilestonesCount) {
    const gained = totalMilestonesReached - awardedMilestonesCount;
    awardedMilestonesCount = totalMilestonesReached;
    hintsRemaining += gained;
    updateHintsUI();
    return gained;
  }
  return 0;
}

function syncCluesVisibilityForPause() {
  const word = wordsData[currentWordIndex] || wordsData[0];
  if (isPaused) {
    cluesAllWrapperEl.hidden = true;
    cluesStoppedWrapperEl.hidden = false;
    stoppedSingleClueEl.innerHTML = `
      <strong>${word.orderNum}-savol · ${word.dirLabel}</strong>
      <div>${word.clue}</div>
    `;
    pausedClueTitleEl.textContent = `${word.orderNum}-savol · ${word.dirLabel}`;
    pausedClueDescEl.textContent = word.clue;
  } else {
    cluesAllWrapperEl.hidden = false;
    cluesStoppedWrapperEl.hidden = true;
  }
}

function setInputsDisabled(disabled) {
  Object.values(inputsMap).forEach((input) => {
    input.disabled = disabled;
  });
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  isPaused = false;
  pausedOverlayEl.hidden = true;
  btnStop.disabled = false;
  btnStart.disabled = true;
  setInputsDisabled(false);
  syncCluesVisibilityForPause();
  updateHintsUI();

  timerInterval = setInterval(() => {
    if (!isPaused && solvedWordIds.size < wordsData.length) {
      elapsedSeconds++;
      timerTextEl.textContent = formatTime(elapsedSeconds);
    }
  }, 1000);
}

function stopTimer() {
  if (solvedWordIds.size >= wordsData.length) return;
  isPaused = true;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  pausedOverlayEl.hidden = false;
  btnStop.disabled = true;
  btnStart.disabled = false;
  setInputsDisabled(true);
  syncCluesVisibilityForPause();
  updateHintsUI();

  const word = wordsData[currentWordIndex];
  statusEl.textContent = `STOP bosildi — faqat ${word.orderNum}-savol ko'rsatilmoqda, vaqt to'xtadi.`;
  statusEl.style.color = "#b45309";
}

function resumeGame() {
  if (solvedWordIds.size >= wordsData.length) return;
  startTimer();
  statusEl.textContent = "O'yin davom ettirilmoqda. Barcha savollar ko'rinmoqda.";
  statusEl.style.color = "#1d4ed8";
  focusWord(currentWordIndex);
}

function getWordAnswer(word) {
  return word.cells.map(([, , answer]) => answer.toUpperCase()).join("");
}

function getWordUserValue(word) {
  return word.cells
    .map(([r, c]) => (inputsMap[getKey(r, c)]?.value || "").toUpperCase())
    .join("");
}

function isWordCompletelyFilled(word) {
  return word.cells.every(([r, c]) => {
    const val = (inputsMap[getKey(r, c)]?.value || "").trim();
    return val.length === 1;
  });
}

function renderClues() {
  acrossListEl.innerHTML = "";
  downListEl.innerHTML = "";

  wordsData.forEach((word, index) => {
    const li = document.createElement("li");
    li.className = "clue-item";
    li.dataset.wordId = word.id;
    li.innerHTML = `<strong>${word.orderNum}-savol.</strong> ${word.clue}`;

    li.addEventListener("click", () => {
      if (isPaused) return;
      focusWord(index);
    });

    clueItemsMap[word.id] = li;

    if (word.dir === "across") {
      acrossListEl.appendChild(li);
    } else {
      downListEl.appendChild(li);
    }
  });
}

function setActiveWord(index) {
  if (index < 0 || index >= wordsData.length) return;
  currentWordIndex = index;
  const word = wordsData[index];

  activeClueTagEl.textContent = `${word.orderNum}-SAVOL · ${word.dirLabel}`;
  activeClueTextEl.textContent = word.clue;

  Object.values(clueItemsMap).forEach((el) => el.classList.remove("active"));
  clueItemsMap[word.id]?.classList.add("active");

  Object.values(cellDivsMap).forEach((div) => div.classList.remove("highlighted"));
  word.cells.forEach(([r, c]) => {
    cellDivsMap[getKey(r, c)]?.classList.add("highlighted");
  });

  if (isPaused) {
    syncCluesVisibilityForPause();
  }
}

function focusWord(index) {
  if (isPaused) return;
  setActiveWord(index);
  const word = wordsData[index];
  if (!word) return;

  for (const [r, c, answer] of word.cells) {
    const input = inputsMap[getKey(r, c)];
    if (!input) continue;
    if (input.value.toUpperCase() !== answer.toUpperCase()) {
      input.focus();
      return;
    }
  }

  const [fr, fc] = word.cells[0];
  inputsMap[getKey(fr, fc)]?.focus();
}

function updateProgress() {
  progressTextEl.textContent = `${solvedWordIds.size} / ${wordsData.length}`;
}

function findNextSequentialUnsolvedIndex(solvedIdx) {
  for (let i = solvedIdx + 1; i < wordsData.length; i++) {
    if (!solvedWordIds.has(wordsData[i].id)) {
      return i;
    }
  }
  for (let i = 0; i < solvedIdx; i++) {
    if (!solvedWordIds.has(wordsData[i].id)) {
      return i;
    }
  }
  return -1;
}

function refreshCellColors() {
  Object.values(inputsMap).forEach((input) => {
    input.classList.remove("solved", "wrong");
  });

  solvedWordIds.clear();

  wordsData.forEach((word) => {
    const userVal = getWordUserValue(word);
    const answerVal = getWordAnswer(word);

    if (userVal === answerVal) {
      solvedWordIds.add(word.id);
      clueItemsMap[word.id]?.classList.add("solved");
      word.cells.forEach(([r, c]) => {
        inputsMap[getKey(r, c)]?.classList.add("solved");
      });
    } else {
      clueItemsMap[word.id]?.classList.remove("solved");
    }
  });

  wordsData.forEach((word) => {
    if (solvedWordIds.has(word.id)) return;
    if (!isWordCompletelyFilled(word)) return;

    word.cells.forEach(([r, c, answer]) => {
      const input = inputsMap[getKey(r, c)];
      if (!input) return;
      const isPartOfSolvedWord = wordsData.some(
        (w) =>
          solvedWordIds.has(w.id) &&
          w.cells.some(([wr, wc]) => wr === r && wc === c)
      );
      if (!isPartOfSolvedWord && input.value.toUpperCase() !== answer.toUpperCase()) {
        input.classList.add("wrong");
      }
    });
  });

  updateProgress();
}

function launchConfetti() {
  confettiLayerEl.innerHTML = "";
  const colors = ["#2563eb", "#16a34a", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4"];
  const totalPieces = 75;

  for (let i = 0; i < totalPieces; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty("--fall-duration", `${2.2 + Math.random() * 2.1}s`);
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    piece.style.width = `${7 + Math.random() * 7}px`;
    piece.style.height = `${12 + Math.random() * 10}px`;
    confettiLayerEl.appendChild(piece);
  }
}

function triggerGrandCelebration() {
  if (celebrationTriggered) return;
  celebrationTriggered = true;
  if (timerInterval) clearInterval(timerInterval);
  btnStop.disabled = true;
  btnStart.disabled = true;
  updateHintsUI();

  Object.values(inputsMap).forEach((input, idx) => {
    setTimeout(() => {
      input.classList.add("celebrate");
    }, idx * 25);
  });

  launchConfetti();
  victoryTimeEl.textContent = formatTime(elapsedSeconds);

  setTimeout(() => {
    victoryModalEl.hidden = false;
  }, 550);
}

function checkWordCompletion(activeRow, activeCol, prevSolvedIds) {
  refreshCellColors();
  const gainedHints = awardFiveWordHintsIfEligible();
  const bonusText = gainedHints > 0 ? ` (+${gainedHints} podskaska qo'shildi!)` : "";

  if (solvedWordIds.size === wordsData.length) {
    statusEl.textContent = `Tabriklaymiz! Barcha 10 ta so'z ${formatTime(elapsedSeconds)} vaqtda topildi!${bonusText}`;
    statusEl.style.color = "#15803d";
    triggerGrandCelebration();
    return;
  }

  const newlySolvedIndex = wordsData.findIndex(
    (w) => solvedWordIds.has(w.id) && !prevSolvedIds.has(w.id)
  );

  if (newlySolvedIndex !== -1) {
    const solvedWord = wordsData[newlySolvedIndex];
    const nextIdx = findNextSequentialUnsolvedIndex(newlySolvedIndex);

    if (nextIdx !== -1) {
      const nextWord = wordsData[nextIdx];
      statusEl.textContent = `"${getWordAnswer(solvedWord)}" to'g'ri! Endi ${nextWord.orderNum}-savolga o'tildi (${nextWord.dirLabel}).${bonusText}`;
      statusEl.style.color = "#15803d";

      setTimeout(() => {
        focusWord(nextIdx);
      }, 180);
    }
    return;
  }

  const activeWord = wordsData[currentWordIndex];
  const candidateWord =
    activeWord && activeWord.cells.some(([r, c]) => r === activeRow && c === activeCol)
      ? activeWord
      : wordsData.find((w) => w.cells.some(([r, c]) => r === activeRow && c === activeCol));

  if (candidateWord && !solvedWordIds.has(candidateWord.id) && isWordCompletelyFilled(candidateWord)) {
    const userVal = getWordUserValue(candidateWord);
    const answerVal = getWordAnswer(candidateWord);
    if (userVal !== answerVal) {
      statusEl.textContent = `Xato javob! ${candidateWord.orderNum}-savol (${candidateWord.dirLabel}) uchun "${userVal}" noto'g'ri — qayta urinib ko'ring.`;
      statusEl.style.color = "#b91c1c";
      return;
    }
  }

  if (candidateWord) {
    const idx = wordsData.findIndex((w) => w.id === candidateWord.id);
    if (idx !== -1) {
      setActiveWord(idx);
    }
  }
}

function moveNextInCurrentWord(r, c) {
  const word = wordsData[currentWordIndex];
  if (word) {
    const idx = word.cells.findIndex(([wr, wc]) => wr === r && wc === c);
    if (idx !== -1 && idx + 1 < word.cells.length) {
      const [nr, nc] = word.cells[idx + 1];
      inputsMap[getKey(nr, nc)]?.focus();
    }
  }
}

function movePrevInCurrentWord(r, c) {
  const word = wordsData[currentWordIndex];
  if (word) {
    const idx = word.cells.findIndex(([wr, wc]) => wr === r && wc === c);
    if (idx > 0) {
      const [pr, pc] = word.cells[idx - 1];
      inputsMap[getKey(pr, pc)]?.focus();
    }
  }
}

function buildGrid() {
  gridEl.innerHTML = "";

  const cellMeta = {};
  wordsData.forEach((word) => {
    word.cells.forEach(([r, c, answer, num]) => {
      const key = getKey(r, c);
      if (!cellMeta[key]) {
        cellMeta[key] = { answer, num: num || null };
      } else if (num && !cellMeta[key].num) {
        cellMeta[key].num = num;
      }
    });
  });

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = getKey(r, c);
      const cell = document.createElement("div");
      cell.className = "cell";
      cellDivsMap[key] = cell;

      if (cellMeta[key]) {
        const { answer, num } = cellMeta[key];
        cell.classList.add("active");

        if (num) {
          const numSpan = document.createElement("span");
          numSpan.className = "num";
          numSpan.textContent = num;
          cell.appendChild(numSpan);
        }

        const input = document.createElement("input");
        input.maxLength = 1;
        input.dataset.row = r;
        input.dataset.col = c;
        input.dataset.answer = answer;

        input.addEventListener("focus", () => {
          if (isPaused) return;
          const currentWord = wordsData[currentWordIndex];
          const currentHasCell = currentWord?.cells.some(([wr, wc]) => wr === r && wc === c);
          if (!currentHasCell) {
            const wordIdx = wordsData.findIndex((w) =>
              w.cells.some(([wr, wc]) => wr === r && wc === c)
            );
            if (wordIdx !== -1) {
              setActiveWord(wordIdx);
            }
          }
        });

        input.addEventListener("input", (e) => {
          if (isPaused) return;
          const prevSolvedIds = new Set(solvedWordIds);

          e.target.value = e.target.value
            .toUpperCase()
            .replace(/[^A-ZА-ЯO'ʻG‘]/gi, "");

          input.classList.remove("celebrate");

          if (e.target.value) {
            moveNextInCurrentWord(r, c);
          }

          checkWordCompletion(r, c, prevSolvedIds);
        });

        input.addEventListener("keydown", (e) => {
          if (isPaused) return;
          if (e.key === "Backspace" && !e.target.value) {
            movePrevInCurrentWord(r, c);
          }
        });

        cell.appendChild(input);
        inputsMap[key] = input;
      }

      gridEl.appendChild(cell);
    }
  }
}

function revealSingleHint() {
  if (isPaused || hintsRemaining <= 0) return;

  const prevSolvedIds = new Set(solvedWordIds);
  const word = wordsData[currentWordIndex];
  if (!word) return;

  for (const [r, c, answer] of word.cells) {
    const input = inputsMap[getKey(r, c)];
    if (!input) continue;
    if (input.value.toUpperCase() !== answer.toUpperCase()) {
      hintsRemaining--;
      updateHintsUI();
      input.value = answer.toUpperCase();
      statusEl.textContent = `${word.orderNum}-savol uchun "${answer.toUpperCase()}" harfi ochildi (qolgan podskaska: ${hintsRemaining}).`;
      statusEl.style.color = "#3730a3";
      checkWordCompletion(r, c, prevSolvedIds);
      return;
    }
  }
}

function checkAnswers() {
  if (isPaused) return;
  let total = 0;
  let correctCount = 0;
  let wrongCount = 0;

  refreshCellColors();
  const gainedHints = awardFiveWordHintsIfEligible();
  const bonusText = gainedHints > 0 ? ` (+${gainedHints} podskaska qo'shildi!)` : "";

  Object.values(inputsMap).forEach((input) => {
    total++;
    const val = input.value.trim().toUpperCase();
    const ans = input.dataset.answer.toUpperCase();

    if (val === ans) {
      correctCount++;
      input.classList.remove("wrong");
      input.classList.add("solved");
    } else if (val !== "") {
      wrongCount++;
      input.classList.remove("solved");
      input.classList.add("wrong");
    }
  });

  if (solvedWordIds.size === wordsData.length || correctCount === total) {
    statusEl.textContent = `Tabriklaymiz! Hamma javob to'g'ri!${bonusText}`;
    statusEl.style.color = "#15803d";
    triggerGrandCelebration();
  } else if (wrongCount > 0) {
    statusEl.textContent = `Xatolik bor! ${wrongCount} ta katak noto'g'ri (qizil rangda), to'g'ri harflar: ${correctCount} / ${total}.${bonusText}`;
    statusEl.style.color = "#b91c1c";
  } else {
    statusEl.textContent = `Hozircha xato yo'q. To'g'ri harflar: ${correctCount} / ${total}.${bonusText}`;
    statusEl.style.color = "#1d4ed8";
  }
}

function revealAnswers() {
  Object.values(inputsMap).forEach((input) => {
    input.value = input.dataset.answer;
    input.classList.remove("wrong");
    input.classList.add("solved");
  });

  wordsData.forEach((word) => {
    solvedWordIds.add(word.id);
    clueItemsMap[word.id]?.classList.add("solved");
  });

  awardFiveWordHintsIfEligible();

  if (timerInterval) clearInterval(timerInterval);
  isPaused = false;
  pausedOverlayEl.hidden = true;
  btnStop.disabled = true;
  btnStart.disabled = true;
  setInputsDisabled(false);
  syncCluesVisibilityForPause();
  updateProgress();
  updateHintsUI();
  statusEl.textContent = "Barcha javoblar ko'rsatildi.";
  statusEl.style.color = "#15803d";
}

function clearGrid() {
  solvedWordIds.clear();
  celebrationTriggered = false;
  elapsedSeconds = 0;
  hintsRemaining = INITIAL_HINTS;
  awardedMilestonesCount = 0;
  timerTextEl.textContent = "00:00";
  confettiLayerEl.innerHTML = "";
  victoryModalEl.hidden = true;

  Object.values(inputsMap).forEach((input) => {
    input.value = "";
    input.classList.remove("solved", "wrong", "celebrate");
  });

  Object.values(clueItemsMap).forEach((li) => {
    li.classList.remove("solved");
  });

  updateProgress();
  updateHintsUI();
  statusEl.textContent = "";
  startTimer();
  focusWord(0);
}

btnStop.addEventListener("click", stopTimer);
btnStart.addEventListener("click", resumeGame);
btnResumeOverlay.addEventListener("click", resumeGame);

document.getElementById("btn-check").addEventListener("click", checkAnswers);
btnHint.addEventListener("click", revealSingleHint);
document.getElementById("btn-reveal").addEventListener("click", revealAnswers);
document.getElementById("btn-clear").addEventListener("click", clearGrid);
document.getElementById("btn-replay").addEventListener("click", clearGrid);
document.getElementById("btn-close-victory").addEventListener("click", () => {
  victoryModalEl.hidden = true;
});

buildGrid();
renderClues();
updateProgress();
updateHintsUI();
setActiveWord(0);
startTimer();