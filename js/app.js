(() => {
  const QUESTIONS_PER_BLOCK = 7;
  const TOTAL_BLOCKS = Math.ceil(QUESTIONS.length / QUESTIONS_PER_BLOCK);
  const AFFINITY_THRESHOLD = 70;
  const RADAR_ORDER = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];

  const NEUTRAL_THEME = {
    color: "#38bdf8",
    rgb: "56, 189, 248",
    btnBg: "#38bdf8",
    btnText: "#061926"
  };

  const answers = {};
  let currentBlock = 0;
  let latestResults = [];
  let eligibleRings = [];
  let activeRingIndex = 0;
  let activeSecret = null;
  let currentChartView = "bars";

  const emblemCache = {};

  const heroTitle = document.getElementById("hero-title");
  const heroSubtitle = document.getElementById("hero-subtitle");
  const defaultTitle = heroTitle.textContent;
  const defaultSubtitleHTML = heroSubtitle.innerHTML;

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

  const affinitySwitcher = document.getElementById("affinity-switcher");
  const ringPillsContainer = document.getElementById("ring-pills");
  const prevRingBtn = document.getElementById("prev-ring-btn");
  const nextRingBtn = document.getElementById("next-ring-btn");

  const spectrumSubtitle = document.getElementById("spectrum-subtitle");
  const spectrumBars = document.getElementById("spectrum-bars");
  const spectrumRadar = document.getElementById("spectrum-radar");
  const viewToggle = document.querySelector(".view-toggle");

  function cacheImage(key, src, alt) {
    const img = new Image();
    img.src = src;
    img.alt = alt;
    img.decoding = "sync";
    img.decode().catch(() => {});
    emblemCache[key] = img;
  }

  function preloadEmblems() {
    Object.values(CORPS_DATA).forEach((corps) => {
      cacheImage(corps.id, `./img/${corps.id}.svg`, `Emblema de ${corps.name}`);
    });

    Object.values(SECRET_CORPS).forEach((secret) => {
      if (secret.imgSrc) {
        cacheImage(secret.id, secret.imgSrc, `Emblema de ${secret.name}`);
      }
    });
  }

  function applyTheme(theme, isResultMode) {
    const root = document.documentElement;
    root.style.setProperty("--theme-color", theme.color);
    root.style.setProperty("--theme-rgb", theme.rgb);
    root.style.setProperty("--theme-btn-bg", theme.btnBg);
    root.style.setProperty("--theme-btn-text", theme.btnText);
    document.body.classList.toggle("result-mode", isResultMode);
  }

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

  function detectSecretEnding() {
    const values = QUESTIONS.map((q) => parseInt(answers[q.id], 10));

    if (values.every((v) => v >= 4)) {
      return SECRET_CORPS.white;
    }
    if (values.every((v) => v <= 2)) {
      return SECRET_CORPS.black;
    }
    if (values.every((v) => v === 3)) {
      return SECRET_CORPS.civilian;
    }
    return null;
  }

  function calculateResults() {
    const totals = {};

    Object.keys(CORPS_DATA).forEach((key) => {
      totals[key] = { rawScore: 0, penalty: 0, max: 0 };
    });

    QUESTIONS.forEach((q) => {
      const val = parseInt(answers[q.id], 10) || 1;
      const points = val - 1;
      totals[q.corps].rawScore += points;
      totals[q.corps].max += 4;

      if (q.penalty) {
        if (val === 4) {
          totals[q.penalty].penalty += 0.5;
        } else if (val === 5) {
          totals[q.penalty].penalty += 1.0;
        }
      }
    });

    return Object.keys(CORPS_DATA)
      .map((key) => {
        const { rawScore, penalty, max } = totals[key];
        const finalScore = Math.max(0, rawScore - penalty);
        const percentage = Math.round((finalScore / max) * 100);
        return {
          ...CORPS_DATA[key],
          rawScore,
          finalScore,
          max,
          percentage
        };
      })
      .sort(
        (a, b) =>
          b.percentage - a.percentage ||
          b.finalScore - a.finalScore ||
          b.rawScore - a.rawScore
      );
  }

  function renderRadarChart(results) {
    const byId = {};
    results.forEach((r) => {
      byId[r.id] = r;
    });

    const ordered = RADAR_ORDER.map((id) => byId[id]);
    const cx = 230;
    const cy = 198;
    const radius = 122;
    const count = ordered.length;
    const levels = [25, 50, 75, 100];

    const getPoint = (index, pct, extraRadius = 0) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
      const r = (radius * pct) / 100 + extraRadius;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
        cos: Math.cos(angle),
        sin: Math.sin(angle)
      };
    };

    const gridPolygons = levels
      .map((lvl) => {
        const pts = ordered
          .map((_, idx) => {
            const p = getPoint(idx, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(" ");
        const cls = lvl === 100 ? "radar-grid radar-grid-outer" : "radar-grid";
        return `<polygon class="${cls}" points="${pts}" />`;
      })
      .join("");

    const levelTicks = [25, 50, 75]
      .map((lvl) => {
        const y = cy - (radius * lvl) / 100;
        return `<text class="radar-tick" x="${cx + 6}" y="${(y + 3).toFixed(1)}">${lvl}%</text>`;
      })
      .join("");

    const axesLines = ordered
      .map((_, idx) => {
        const p = getPoint(idx, 100);
        return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" />`;
      })
      .join("");

    const dataPoints = ordered.map((c, idx) => getPoint(idx, c.percentage));
    const dataPolygonPts = dataPoints
      .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" ");

    const vertexDots = ordered
      .map((c, idx) => {
        const p = dataPoints[idx];
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.8" fill="${c.color}" stroke="#090c14" stroke-width="1.6" />`;
      })
      .join("");

    const axisLabels = ordered
      .map((c, idx) => {
        const p = getPoint(idx, 100, 26);
        let anchor = "middle";
        if (p.cos > 0.15) anchor = "start";
        else if (p.cos < -0.15) anchor = "end";

        let yOffset = 0;
        if (p.sin < -0.85) yOffset = -8;
        else if (p.sin > 0.75) yOffset = 10;

        const baseY = p.y + yOffset;
        return `
          <text x="${p.x.toFixed(1)}" y="${baseY.toFixed(1)}" text-anchor="${anchor}">
            <tspan class="radar-label-name" x="${p.x.toFixed(1)}" dy="0">${c.shortEmotion}</tspan>
            <tspan class="radar-label-pct" x="${p.x.toFixed(1)}" dy="15" fill="${c.color}">${c.percentage}%</tspan>
          </text>`;
      })
      .join("");

    spectrumRadar.innerHTML = `
      <svg class="radar-svg" viewBox="0 0 460 390" role="img" aria-label="Gráfico de radar del Espectro Emocional">
        ${gridPolygons}
        ${axesLines}
        ${levelTicks}
        <polygon class="radar-area" points="${dataPolygonPts}" />
        ${vertexDots}
        ${axisLabels}
      </svg>
    `;
  }

  function renderSecretCard(secret) {
    applyTheme(secret, true);

    const emblemBox = document.getElementById("primary-emblem");
    emblemBox.classList.toggle("light-bg", Boolean(secret.lightBg));

    if (secret.imgSrc && emblemCache[secret.id]) {
      emblemBox.replaceChildren(emblemCache[secret.id]);
    } else if (secret.svg) {
      emblemBox.innerHTML = secret.svg;
    }

    document.getElementById("result-label").textContent =
      secret.id === "civilian" ? "Anomalía en el escaneo" : "Final secreto desbloqueado";
    document.getElementById("primary-name").textContent = secret.name;
    document.getElementById("primary-emotion").textContent = secret.emotionLabel;
    document.getElementById("primary-percent").textContent = secret.badgeText;
    document.getElementById("primary-desc").textContent = secret.description;
    document.getElementById("primary-oath").textContent = `"${secret.oath}"`;

    const secondaryNote = document.getElementById("secondary-note");
    secondaryNote.textContent = secret.noteText;
    secondaryNote.classList.remove("hidden");
  }

  function renderActiveRing() {
    const ring = eligibleRings[activeRingIndex];
    const topPct = latestResults[0].percentage;
    const tiedCount = latestResults.filter((r) => r.percentage === topPct).length;
    const rank = latestResults.findIndex((r) => r.id === ring.id) + 1;

    applyTheme(ring, true);

    let label = `Afinidad alta · Puesto #${rank}`;
    if (ring.percentage === topPct) {
      label = tiedCount > 1 ? "Empate en primer lugar" : "Tu anillo principal";
    }

    document.getElementById("result-label").textContent = label;

    const emblemBox = document.getElementById("primary-emblem");
    emblemBox.classList.remove("light-bg");
    emblemBox.replaceChildren(emblemCache[ring.id]);

    document.getElementById("primary-name").textContent = ring.name;
    document.getElementById("primary-emotion").textContent = ring.emotionLabel;
    document.getElementById("primary-percent").textContent = `${ring.percentage}% de afinidad`;
    document.getElementById("primary-desc").textContent = ring.description;
    document.getElementById("primary-oath").textContent = `"${ring.oath}"`;

    ringPillsContainer.querySelectorAll(".ring-pill").forEach((pill, idx) => {
      pill.classList.toggle("active", idx === activeRingIndex);
    });
  }

  function renderSwitcher() {
    if (activeSecret || eligibleRings.length <= 1) {
      affinitySwitcher.classList.add("hidden");
      ringPillsContainer.innerHTML = "";
      return;
    }

    affinitySwitcher.classList.remove("hidden");
    ringPillsContainer.innerHTML = eligibleRings
      .map(
        (ring, idx) => `
        <button
          type="button"
          class="ring-pill${idx === activeRingIndex ? " active" : ""}"
          data-index="${idx}"
          style="--pill-color: ${ring.color};"
        >
          <span class="ring-pill-dot"></span>
          <span>${ring.shortEmotion} · ${ring.percentage}%</span>
        </button>`
      )
      .join("");
  }

  function setChartView(view) {
    currentChartView = view;
    const showRadar = view === "radar";

    spectrumBars.classList.toggle("hidden", showRadar);
    spectrumRadar.classList.toggle("hidden", !showRadar);
    spectrumSubtitle.textContent = showRadar
      ? "Distribución en el espectro cromático"
      : "Ordenado por afinidad";

    viewToggle.querySelectorAll(".toggle-btn").forEach((btn) => {
      const isActive = btn.dataset.view === view;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function renderResults(results) {
    latestResults = results;
    activeSecret = detectSecretEnding();
    eligibleRings = results.filter((r) => r.percentage >= AFFINITY_THRESHOLD);
    if (eligibleRings.length === 0) {
      eligibleRings = [results[0]];
    }
    activeRingIndex = 0;

    if (activeSecret) {
      heroTitle.textContent =
        activeSecret.id === "civilian"
          ? "Escaneo Sin Coincidencias"
          : "¡Resultado Secreto del Espectro!";
      heroSubtitle.textContent =
        activeSecret.id === "civilian"
          ? "Ninguno de los siete cuerpos logró fijar tu señal emocional."
          : "Tus respuestas rompieron los límites habituales del Espectro Emocional.";

      renderSwitcher();
      renderSecretCard(activeSecret);
    } else {
      heroTitle.textContent = "Tu Resultado del Espectro";
      heroSubtitle.textContent =
        eligibleRings.length > 1
          ? "El anillo ha escaneado tus respuestas. Explora tus cuerpos con mayor afinidad para ver cuál te representa mejor."
          : "El anillo ha escaneado tus respuestas. Este es tu perfil completo dentro de los 7 cuerpos.";

      renderSwitcher();
      renderActiveRing();

      const primary = results[0];
      const tied = results.filter(
        (r) => r.id !== primary.id && r.percentage === primary.percentage
      );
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
    }

    spectrumBars.innerHTML = results
      .map(
        (c) => `
        <div class="bar-row">
          <div class="bar-row-meta">
            <div class="bar-title">
              <span class="bar-dot" style="background: ${c.color}; box-shadow: 0 0 8px ${c.color};"></span>
              <strong>${c.name}</strong>
              <span class="bar-emotion">· ${c.emotion}</span>
            </div>
            <span class="bar-pct" style="color: ${c.color};">${c.percentage}%</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${c.percentage}%; background: ${c.color};"></div>
          </div>
        </div>`
      )
      .join("");

    renderRadarChart(results);
    setChartView(currentChartView);

    quizSection.classList.add("hidden");
    progressWrapper.classList.add("hidden");
    resultSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildShareText() {
    let ringHeader;

    if (activeSecret) {
      ringHeader = `💍 Final secreto: ${activeSecret.emoji} ${activeSecret.name} (${activeSecret.emotion})`;
    } else {
      const selected = eligibleRings[activeRingIndex] || latestResults[0];
      const isCustomPick = selected.id !== latestResults[0].id;
      ringHeader = isCustomPick
        ? `💍 Mi anillo elegido: ${selected.emoji} ${selected.name} (${selected.emotion} — ${selected.percentage}%)`
        : `💍 Mi anillo: ${selected.emoji} ${selected.name} (${selected.emotion} — ${selected.percentage}%)`;
    }

    const lines = latestResults.map(
      (c) => `${c.emoji} ${c.name} (${c.emotion}): ${c.percentage}%`
    );

    return [
      "🌌 Test del Espectro Emocional — Lantern Corps (DC)",
      ringHeader,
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
    eligibleRings = [];
    activeRingIndex = 0;
    activeSecret = null;

    document.getElementById("primary-emblem").classList.remove("light-bg");
    applyTheme(NEUTRAL_THEME, false);
    heroTitle.textContent = defaultTitle;
    heroSubtitle.innerHTML = defaultSubtitleHTML;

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

  prevRingBtn.addEventListener("click", () => {
    if (eligibleRings.length <= 1) return;
    activeRingIndex = (activeRingIndex - 1 + eligibleRings.length) % eligibleRings.length;
    renderActiveRing();
  });

  nextRingBtn.addEventListener("click", () => {
    if (eligibleRings.length <= 1) return;
    activeRingIndex = (activeRingIndex + 1) % eligibleRings.length;
    renderActiveRing();
  });

  ringPillsContainer.addEventListener("click", (e) => {
    const pill = e.target.closest(".ring-pill");
    if (!pill) return;
    activeRingIndex = parseInt(pill.dataset.index, 10);
    renderActiveRing();
  });

  viewToggle.addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle-btn");
    if (!btn) return;
    setChartView(btn.dataset.view);
  });

  quizForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (Object.keys(answers).length < QUESTIONS.length) return;
    const results = calculateResults();
    renderResults(results);
  });

  copyBtn.addEventListener("click", copyResult);
  retryBtn.addEventListener("click", resetQuiz);

  preloadEmblems();
  renderCurrentBlock();
})();