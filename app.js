(function () {
  const styles = window.STYLE_DATA;
  const parser = window.MelodyParser;
  const state = {
    selectedStyleId: styles[0].id,
    lastResultText: ""
  };

  const els = {
    keySelect: document.querySelector("#keySelect"),
    meterSelect: document.querySelector("#meterSelect"),
    jianpuInput: document.querySelector("#jianpuInput"),
    fillExampleButton: document.querySelector("#fillExampleButton"),
    styleGrid: document.querySelector("#styleGrid"),
    generateButton: document.querySelector("#generateButton"),
    result: document.querySelector("#result"),
    resultHint: document.querySelector("#resultHint"),
    copyButton: document.querySelector("#copyButton"),
    exportStatus: document.querySelector("#exportStatus")
  };

  const exampleMelody = "1 1 5 5 6 6 5 - | 4 4 3 3 2 2 1 -";

  init();

  function init() {
    renderStyleCards();
    bindEvents();
  }

  function bindEvents() {
    els.generateButton.addEventListener("click", generatePlan);
    els.fillExampleButton.addEventListener("click", fillExampleMelody);
    els.copyButton.addEventListener("click", copyResult);

    bindUploadStatus("#musicXmlInput", "#musicXmlStatus", "已选择 MusicXML：");
    bindUploadStatus("#midiInput", "#midiStatus", "已选择 MIDI：");
    bindUploadStatus("#jianpuFileInput", "#jianpuFileStatus", "已选择简谱文本：");

    document.querySelectorAll(".export-placeholder").forEach((button) => {
      button.addEventListener("click", () => {
        els.exportStatus.textContent = "这个导出入口已经预留，后续版本会接入真实文件生成。";
      });
    });
  }

  function fillExampleMelody() {
    els.jianpuInput.value = exampleMelody;
    els.resultHint.textContent = "已填入示例旋律，可以直接选择风格并生成改编方案。";
  }

  function renderStyleCards() {
    els.styleGrid.innerHTML = styles
      .map(
        (style, index) => `
          <button class="style-card ${index === 0 ? "active" : ""}" type="button" data-style-id="${style.id}">
            <strong>${style.name}</strong>
            <span>${style.description}</span>
            <em>${style.keywords.join(" / ")}</em>
          </button>
        `
      )
      .join("");

    els.styleGrid.querySelectorAll(".style-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedStyleId = card.dataset.styleId;
        els.styleGrid.querySelectorAll(".style-card").forEach((item) => item.classList.remove("active"));
        card.classList.add("active");
        previewSelectedStyle();
      });
    });
  }

  function previewSelectedStyle() {
    const style = getSelectedStyle();
    els.resultHint.textContent = `当前选择「${style.name}」。点击生成后会刷新和声、配器与曲目参考。`;
  }

  function generatePlan() {
    const style = getSelectedStyle();
    const analysis = parser.parseJianpu(els.jianpuInput.value.trim(), els.keySelect.value, els.meterSelect.value);

    if (!analysis.notes.length) {
      els.result.className = "result empty-state";
      els.result.innerHTML = "<p>暂时没有识别到简谱内容。请尝试输入：1 1 5 5 6 6 5 - | 4 4 3 3 2 2 1 -</p>";
      return;
    }

    els.result.className = "result";
    els.resultHint.textContent = `已根据「${style.name}」生成原创改编建议。`;
    els.result.innerHTML = renderResult(style, analysis);
    state.lastResultText = els.result.innerText;
  }

  function renderResult(style, analysis) {
    return `
      ${renderAnalysis(analysis)}
      ${renderHarmonyScheme(style.harmonySchemes[0], analysis, "A")}
      ${renderHarmonyScheme(style.harmonySchemes[1], analysis, "B")}
      ${renderOrchestration(style)}
      ${renderReferences(style)}
      ${renderArrangementSteps(style, analysis)}
    `;
  }

  function renderAnalysis(analysis) {
    return `
      <article class="result-card">
        <h3>旋律分析</h3>
        <div class="analysis-grid">
          <p><strong>调性判断</strong><span>${analysis.keyLabel}</span></p>
          <p><strong>节拍</strong><span>${analysis.meter}</span></p>
          <p><strong>乐句结构</strong><span>${analysis.measureCount} 小节，${analysis.phrases.length || 1} 个输入片段</span></p>
          <p><strong>音域</strong><span>${analysis.range}</span></p>
        </div>
        <p>${analysis.rhythmSummary}</p>
        <p class="copyright-note">生成内容只提供原创编曲建议和风格分析，不复制任何受版权保护作品的旋律、完整和声段落或配器细节。</p>
      </article>
    `;
  }

  function renderHarmonyScheme(scheme, analysis, label) {
    const chords = analysis.key.includes("minor") ? scheme.chordsMinor : scheme.chordsMajor;
    const measureCount = Math.max(4, Math.min(8, analysis.measureCount || 4));

    return `
      <article class="result-card">
        <h3>和声方案 ${label}：${scheme.name}</h3>
        <p><strong>调性判断：</strong>${analysis.keyLabel}</p>
        <div class="measure-grid">
          ${Array.from({ length: measureCount }, (_, index) => {
            const chord = chords[index % chords.length];
            const roman = scheme.roman[index % scheme.roman.length];
            return `
              <div class="measure-card">
                <strong>第 ${index + 1} 小节</strong>
                <span>和弦：${chord}</span>
                <span>级数：${roman}</span>
              </div>
            `;
          }).join("")}
        </div>
        <p><strong>和声色彩：</strong>${scheme.color}</p>
        <p><strong>适合原因：</strong>${scheme.reason}</p>
      </article>
    `;
  }

  function renderOrchestration(style) {
    const groups = [
      ["主旋律乐器", style.orchestration.melody],
      ["和声铺底乐器", style.orchestration.harmony],
      ["低音乐器", style.orchestration.bass],
      ["副旋律/对位乐器", style.orchestration.counter],
      ["装饰性乐器", style.orchestration.ornament],
      ["打击乐/特殊音色", style.orchestration.percussion]
    ];

    return `
      <article class="result-card">
        <h3>乐器推荐与选择</h3>
        <div class="orchestration-grid">
          ${groups
            .map(
              ([title, items]) => `
                <section class="instrument-group">
                  <h4>${title}</h4>
                  ${items.map((item) => `<p>${item}</p>`).join("")}
                </section>
              `
            )
            .join("")}
        </div>
      </article>
    `;
  }

  function renderReferences(style) {
    return `
      <article class="result-card">
        <h3>同风格著名曲目参考</h3>
        <p class="copyright-note">以下曲目仅用于学习风格特征，请不要直接复制旋律、和声完整段落或配器细节。</p>
        <div class="reference-grid">
          ${style.references
            .map(
              ([title, artist, point]) => `
                <section class="reference-card">
                  <p><strong>曲目</strong><span>${artist} - ${title}</span></p>
                  <p><strong>参考点</strong><span>${point}</span></p>
                  <p><strong>学习提醒</strong><span>只分析风格特征，不照搬旋律或完整段落。</span></p>
                </section>
              `
            )
            .join("")}
        </div>
      </article>
    `;
  }

  function renderArrangementSteps(style, analysis) {
    return `
      <article class="result-card">
        <h3>编曲层次建议</h3>
        <ol class="step-list">
          <li><strong>开头：</strong>${style.arrangementLayers.opening}</li>
          <li><strong>中段：</strong>${style.arrangementLayers.middle}</li>
          <li><strong>高潮：</strong>${style.arrangementLayers.climax}</li>
          <li><strong>结尾：</strong>${style.arrangementLayers.ending}</li>
        </ol>
        <p>针对当前旋律，可以先保持 ${analysis.keyLabel} 的旋律轮廓不变，再通过和声色彩、音区扩展、动态变化和配器层次完成风格化改编。</p>
      </article>
    `;
  }

  function bindUploadStatus(inputSelector, statusSelector, prefix) {
    const input = document.querySelector(inputSelector);
    const status = document.querySelector(statusSelector);
    input.addEventListener("change", () => {
      status.textContent = input.files.length ? `${prefix}${input.files[0].name}` : "尚未选择文件。";
    });
  }

  async function copyResult() {
    if (!state.lastResultText) {
      els.exportStatus.textContent = "还没有可复制的方案，请先点击生成。";
      return;
    }

    try {
      await navigator.clipboard.writeText(state.lastResultText);
      els.exportStatus.textContent = "已复制当前文字方案。";
    } catch (error) {
      els.exportStatus.textContent = "浏览器没有开放剪贴板权限，可以手动选中结果文字复制。";
    }
  }

  function getSelectedStyle() {
    return styles.find((style) => style.id === state.selectedStyleId) || styles[0];
  }
})();
