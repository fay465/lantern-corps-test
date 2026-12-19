(() => {
  const QUESTIONS_PER_BLOCK = 5;
  const TOTAL_BLOCKS = Math.ceil(QUESTIONS.length / QUESTIONS_PER_BLOCK);

  const answers = {};
  let currentBlock = 0;
  let latestResults = [];

  const quizSection = document.getElementById("quiz-section");
  const resultSection = document.getElementById("result-section");
  const progressWrapper = document.getElementById("progress-bar-wrapper");
  const blockText = document.getElementById("block-text");
  const progressText = document.getElementById("progress-text");
  const progressFill = document.getElementById("progress-fill");
  const questionsContainer = document.getElementById("questions-container");
  const quizForm = document.getElementById("quiz-form");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitBtn = document.getElementById("submit-btn");
  const copyBtn = document.getElementById("copy-btn");
  const retryBtn = document.getElementById("retry-btn");

  function getBlockQuestions(blockIndex) {
    const start = blockIndex * QUESTIONS_PER_BLOCK;
    return QUESTIONS.slice(start, start + QUESTIONS_PER_BLOCK);
  }

  function renderCurrentBlock() {
    questionsContainer.innerHTML = "";
    const blockQuestions = getBlockQuestions(currentBlock);

    blockQuestions.forEach((q) => {
      const savedVal = answers[q.id];
      const card = document.createElement("div");
      card.className = `question-card${savedVal !== undefined ? " answered" : ""}`;
      card.dataset.questionId = q.id;

      const buttonsHtml = [1, 2, 3, 4, 5]
        .map(
          (val) => `
          <button
            type="button"
            class="rating-btn${savedVal === val ? " selected" : ""}"
            data-qid="${q.id}"
            data-value="${val}"
            aria-label="Pregunta ${q.id}, puntuación ${val}"
          >${val}</button>`
        )
        .join("");

      card.innerHTML = `
        <div class="question-header">
          <span class="question-num">${q.id}</span>
          <p class="question-text">${q.text}</p>
        </div>
        <div class="rating-row">${buttonsHtml}</div>
        <div class="rating-labels">
          <span>En desacuerdo</span>
          <span>De acuerdo</span>
        </div>
      `;

      questionsContainer.appendChild(card);
    });

    updateControls();
  }

  function updateControls() {
    const answeredCount = Object.keys(answers).length;
    const total = QUESTIONS.length;
    const pct = Math.round((answeredCount / total) * 100);

    blockText.textContent = `Bloque ${currentBlock + 1} de ${TOTAL_BLOCKS}`;
    progressText.textContent = `${answeredCount} / ${total}`;
    progressFill.style.width = `${pct}%`;

    const isFirst = currentBlock === 0;
    const isLast = currentBlock === TOTAL_BLOCKS - 1;
    const blockComplete = getBlockQuestions(currentBlock).every(
      (q) => answers[q.id] !== undefined
    );

    prevBtn.classList.toggle("hidden", isFirst);
    nextBtn.classList.toggle("hidden", isLast);
    submitBtn.classList.toggle("hidden", !isLast);

    nextBtn.disabled = !blockComplete;
    submitBtn.disabled = answeredCount < total;
  }

  function handleOptionClick(event) {
    const btn = event.target.closest(".rating-btn");
    if (!btn) return;

    const qId = parseInt(btn.dataset.qid, 10);
    const value = parseInt(btn.dataset.value, 10);
    answers[qId] = value;

    const card = btn.closest(".question-card");
    card.classList.add("answered");
    card.querySelectorAll(".rating-btn").forEach((b) => {
      b.classList.toggle("selected", b === btn);
    });

    updateControls();
  }

  function calculateResults() {
    const totals = {};

    Object.keys(CORPS_DATA).forEach((key) => {
      totals[key] = { score: 0, max: 0 };
    });

    QUESTIONS.forEach((q) => {
      const val = parseInt(answers[q.id], 10) || 0;
      totals[q.corps].score += val;
      totals[q.corps].max += 5;
    });

    return Object.keys(CORPS_DATA)
      .map((key) => {
        const { score, max } = totals[key];
        const percentage = Math.round((score / max) * 100);
        return {
          ...CORPS_DATA[key],
          score,
          max,
          percentage
        };
      })
      .sort((a, b) => b.percentage - a.percentage || b.score - a.score);
  }

  function renderResults(results) {
    latestResults = results;
    const primary = results[0];
    const tied = results.filter(
      (r) => r.id !== primary.id && r.percentage === primary.percentage
    );

    const primaryCard = document.getElementById("primary-card");
    primaryCard.style.setProperty("--corps-color", primary.color);

    document.getElementById("primary-emblem").innerHTML = primary.svg;
    document.getElementById("primary-name").textContent = primary.name;
    document.getElementById("primary-emotion").textContent = `Luz de la ${primary.emotion}`;
    document.getElementById("primary-percent").textContent = `${primary.percentage}% de afinidad (${primary.score}/${primary.max})`;
    document.getElementById("primary-desc").textContent = primary.description;
    document.getElementById("primary-oath").textContent = `"${primary.oath}"`;

    const secondaryNote = document.getElementById("secondary-note");
    if (tied.length > 0) {
      const names = tied.map((c) => `${c.name} (${c.percentage}%)`).join(", ");
      secondaryNote.textContent = `Empate en primer lugar con: ${names}.`;
      secondaryNote.classList.remove("hidden");
    } else if (results[1]) {
      secondaryNote.textContent = `Afinidad secundaria más alta: ${results[1].name} (${results[1].percentage}%).`;
      secondaryNote.classList.remove("hidden");
    } else {
      secondaryNote.classList.add("hidden");
    }

    const barsContainer = document.getElementById("spectrum-bars");
    barsContainer.innerHTML = results
      .map(
        (c) => `
        <div class="bar-row">
          <div class="bar-row-meta">
            <div class="bar-title">
              <span class="bar-dot" style="background: ${c.color}; box-shadow: 0 0 8px ${c.color};"></span>
              <strong>${c.name}</strong>
              <span class="bar-emotion">· ${c.emotion}</span>
            </div>
            <div class="bar-stats">
              <span class="bar-raw">${c.score}/${c.max}</span>
              <span class="bar-pct" style="color: ${c.color};">${c.percentage}%</span>
            </div>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${c.percentage}%; background: ${c.color};"></div>
          </div>
        </div>`
      )
      .join("");

    quizSection.classList.add("hidden");
    progressWrapper.classList.add("hidden");
    resultSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildShareText() {
    const top = latestResults[0];
    const lines = latestResults.map(
      (c) => `${c.emoji} ${c.name} (${c.emotion}): ${c.percentage}% (${c.score}/${c.max})`
    );

    return [
      "🌌 Test del Espectro Emocional — Lantern Corps (DC)",
      `💍 Mi anillo: ${top.emoji} ${top.name} (${top.emotion} — ${top.percentage}%)`,
      "",
      "📊 Mi espectro completo:",
      ...lines
    ].join("\n");
  }

  async function copyResult() {
    const text = buildShareText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    const originalText = copyBtn.textContent;
    copyBtn.textContent = "¡Copiado!";
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1800);
  }

  function resetQuiz() {
    Object.keys(answers).forEach((k) => delete answers[k]);
    currentBlock = 0;
    latestResults = [];
    renderCurrentBlock();

    resultSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    progressWrapper.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  questionsContainer.addEventListener("click", handleOptionClick);

  prevBtn.addEventListener("click", () => {
    if (currentBlock > 0) {
      currentBlock--;
      renderCurrentBlock();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentBlock < TOTAL_BLOCKS - 1) {
      currentBlock++;
      renderCurrentBlock();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  quizForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (Object.keys(answers).length < QUESTIONS.length) return;
    const results = calculateResults();
    renderResults(results);
  });

  copyBtn.addEventListener("click", copyResult);
  retryBtn.addEventListener("click", resetQuiz);

  renderCurrentBlock();
})();
