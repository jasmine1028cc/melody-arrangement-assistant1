(function () {
  const degreeToName = {
    "1": "do",
    "2": "re",
    "3": "mi",
    "4": "fa",
    "5": "sol",
    "6": "la",
    "7": "ti",
    "0": "休止"
  };

  function parseJianpu(input, key, meter) {
    const phrases = input
      .split("|")
      .map((phrase) => phrase.trim())
      .filter(Boolean);

    const tokens = input.match(/[1-7](?:[’,']|,)?|0|-|\|/g) || [];
    const notes = [];
    let measure = 1;

    tokens.forEach((token) => {
      if (token === "|") {
        measure += 1;
        return;
      }

      if (token === "-") {
        if (notes.length) {
          notes[notes.length - 1].extension += 1;
        }
        return;
      }

      const degree = token[0];
      const octave = token.includes("’") || token.includes("'") ? 1 : token.includes(",") ? -1 : 0;
      notes.push({
        token,
        degree,
        name: degreeToName[degree],
        octave,
        measure,
        isRest: degree === "0",
        extension: 0
      });
    });

    const soundingNotes = notes.filter((note) => !note.isRest);
    const measureCount = Math.max(measure, phrases.length || 1);
    const range = getJianpuRange(soundingNotes);
    const repeated = soundingNotes.filter((note, index) => index > 0 && note.degree === soundingNotes[index - 1].degree).length;
    const extensions = notes.reduce((sum, note) => sum + note.extension, 0);
    const rests = notes.filter((note) => note.isRest).length;

    return {
      input,
      key,
      meter,
      phrases,
      tokens,
      notes,
      soundingNotes,
      measureCount,
      range,
      repeated,
      extensions,
      rests,
      keyLabel: formatKeyLabel(key),
      rhythmSummary: buildRhythmSummary(notes, measureCount, meter, extensions, rests, repeated)
    };
  }

  function getJianpuRange(notes) {
    if (!notes.length) return "暂无可识别音高";

    const values = notes.map((note) => Number(note.degree) + note.octave * 7);
    const low = Math.min(...values);
    const high = Math.max(...values);
    const lowNote = notes[values.indexOf(low)].token;
    const highNote = notes[values.indexOf(high)].token;
    return `${lowNote} 到 ${highNote}，约 ${high - low} 个简谱级进跨度`;
  }

  function buildRhythmSummary(notes, measureCount, meter, extensions, rests, repeated) {
    const avg = measureCount ? Math.round(notes.length / measureCount) : notes.length;
    const parts = [`当前按 ${meter} 理解，共约 ${measureCount} 小节，平均每小节 ${avg} 个输入符号。`];

    if (extensions) parts.push(`出现 ${extensions} 个延长音，适合在句尾或强拍保留呼吸。`);
    if (rests) parts.push(`包含 ${rests} 个休止符，可以作为配器留白或副旋律进入点。`);
    if (repeated) parts.push(`重复音较多，适合用和声、音区和配器层次制造变化。`);
    if (!extensions && !rests) parts.push("节奏信息较简洁，MVP 会先按均匀时值生成编曲建议。");

    return parts.join("");
  }

  function formatKeyLabel(key) {
    const [tonic, mode] = key.split(" ");
    return `${tonic} ${mode === "minor" ? "小调" : "大调"}`;
  }

  window.MelodyParser = {
    parseJianpu
  };
})();
