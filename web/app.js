// app.js
(() => {
  const $ = (id) => document.getElementById(id);

  const els = {
    tone: $("tone"),
    length: $("length"),
    chipTone: $("chipTone"),
    chipLength: $("chipLength"),
    chipStamp: $("chipStamp"),
    storyText: $("storyText"),
    btnGenerate: $("btnGenerate"),
    btnCopy: $("btnCopy"),
    btnSave: $("btnSave"),
    btnDownload: $("btnDownload"),
    btnClearSaves: $("btnClearSaves"),
    savedList: $("savedList"),

    who: $("who"),
    where: $("where"),
    service: $("service"),
    virtue: $("virtue"),
    customLine: $("customLine"),
    btnUseDetails: $("btnUseDetails"),
    btnResetDetails: $("btnResetDetails"),
  };

  const LS_KEY = "gifnar_legacy_saves_v1";
  const DETAILS_KEY = "gifnar_legacy_details_v1";

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const nowStamp = () => {
    const d = new Date();
    return d.toLocaleString([], { year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  };

  // Base ingredients
  const banks = {
    who: [
      "a father and son",
      "a quiet volunteer",
      "a tired worker with a steady heart",
      "a family carrying forward an old promise",
      "a Gifnar descendant with sleeves rolled up",
      "someone who chose service over comfort",
      "a kid learning what strength is for",
    ],
    where: [
      "a busy food bank",
      "a church hallway with folding tables",
      "a school gym lined with boxes",
      "a neighborhood pantry",
      "a community center before sunrise",
      "a warehouse echoing with gratitude",
      "a loading dock where help becomes hope",
    ],
    service: [
      "sorted food with care and speed",
      "lifted boxes like they were prayers with handles",
      "packed bags for families they would never meet",
      "stacked crates, checked labels, and kept going",
      "worked quietly, letting the work speak",
      "made space for others to breathe easier",
      "showed up early and stayed until it was done",
    ],
    virtue: [
      "steadiness",
      "compassion",
      "courage",
      "humility",
      "faithfulness",
      "gentleness",
      "joy",
      "gratitude",
    ],
    challenge: [
      "even when hands were sore",
      "even when nobody was watching",
      "even when the day felt heavy",
      "even when the world kept rushing",
      "even when the job looked too big",
      "even when it would have been easier to skip",
    ],
    payoff: [
      "and somewhere, a family ate dinner with less worry.",
      "and the room felt lighter—like hope has a sound.",
      "and the legacy became real in the smallest motions.",
      "and kindness moved like a current through ordinary hours.",
      "and a child learned that greatness is mostly showing up.",
      "and the quiet work echoed louder than applause.",
    ],
    gifnar: [
      "The Gifnar didn’t measure strength by what they could take, but by what they could carry for others.",
      "Steel may win battles—service wins the war against time.",
      "A legacy isn’t a name you inherit. It’s a choice you repeat.",
      "In the old way, giving wasn’t a gesture. It was a posture.",
      "The truest heritage is what you practice when nobody asks you to.",
    ],
    scriptureClose: [
      "“Let us not love in word or talk but in deed and in truth.” (1 John 3:18)",
      "“Do not grow weary of doing good.” (Galatians 6:9)",
      "“Whatever you did for one of the least of these… you did for Me.” (Matthew 25:40)",
      "“Let your light shine before others.” (Matthew 5:16)",
    ],
    funnyTwist: [
      "and yes—somehow the tape dispenser still vanished like it had a mission of its own.",
      "and the boxes? They kept multiplying like gremlins with a shipping label.",
      "and the forklift beep became the unofficial soundtrack of heroism.",
      "and someone definitely packed one bag like it was Tetris—expert mode.",
    ],
    epicFX: [
      "Dawn watched in silence as purpose took its place.",
      "The air itself felt like a vow being kept.",
      "Every step said: we are still the kind of people who show up.",
      "The work wasn’t glamorous—so it was holy in its honesty.",
    ],
    warmFX: [
      "It wasn’t dramatic. It was just right.",
      "No spotlight—just steady hands and a willing heart.",
      "Love looked like ordinary effort, repeated on purpose.",
      "The room carried that quiet warmth you feel when people care.",
    ],
  };

  // Optional personalization state
  let custom = {
    who: "",
    where: "",
    service: "",
    virtue: "",
    customLine: "",
  };

  const loadDetails = () => {
    try {
      const raw = localStorage.getItem(DETAILS_KEY);
      if (!raw) return;
      const obj = JSON.parse(raw);
      custom = { ...custom, ...obj };
      els.who.value = custom.who || "";
      els.where.value = custom.where || "";
      els.service.value = custom.service || "";
      els.virtue.value = custom.virtue || "";
      els.customLine.value = custom.customLine || "";
    } catch {}
  };

  const saveDetails = () => {
    localStorage.setItem(DETAILS_KEY, JSON.stringify(custom));
  };

  const setChips = () => {
    const toneLabel = els.tone.value.charAt(0).toUpperCase() + els.tone.value.slice(1);
    const lenLabel = els.length.value.charAt(0).toUpperCase() + els.length.value.slice(1);
    els.chipTone.textContent = toneLabel;
    els.chipLength.textContent = lenLabel;
    els.chipStamp.textContent = nowStamp();
  };

  const fill = (key) => (custom[key] && custom[key].trim() ? custom[key].trim() : pick(banks[key]));

  const buildStory = () => {
    const tone = els.tone.value;
    const length = els.length.value;

    const W = fill("who");
    const P = fill("where");
    const S = fill("service");
    const V = fill("virtue");
    const C = pick(banks.challenge);
    const payoff = pick(banks.payoff);

    const line = (custom.customLine && custom.customLine.trim()) ? custom.customLine.trim() : "";

    let opener, flavor, closer;

    if (tone === "epic") {
      opener = pick(banks.epicFX);
      flavor = pick(banks.gifnar);
      closer = payoff;
    } else if (tone === "funny") {
      opener = "Some mornings start with coffee. This one started with purpose.";
      flavor = pick(banks.funnyTwist);
      closer = payoff;
    } else if (tone === "scripture") {
      opener = "Service is a kind of worship when it’s done with love.";
      flavor = pick(banks.scriptureClose);
      closer = pick(banks.gifnar);
    } else {
      opener = pick(banks.warmFX);
      flavor = pick(banks.gifnar);
      closer = payoff;
    }

    // Compose variants by length
    const short = [
      `${opener}`,
      `In ${P}, ${W} ${S}—a simple act of ${V}.`,
      (line ? line : ""),
      `${closer}`,
    ].filter(Boolean).join("\n\n");

    const medium = [
      `${opener}`,
      `In ${P}, ${W} ${S} ${C}.`,
      `It didn’t look like a headline. It looked like ${V} in motion.`,
      (line ? line : ""),
      `${flavor}`,
      `${closer}`,
    ].filter(Boolean).join("\n\n");

    const long = [
      `${opener}`,
      `In ${P}, ${W} ${S} ${C}.`,
      `Boxes shifted. Labels blurred. The work kept coming—so they kept answering.`,
      `Not for applause. Not for a photo. Just for people.`,
      `That’s the old way: ${V} practiced where it counts—when the room is ordinary and the need is real.`,
      (line ? line : ""),
      `${flavor}`,
      (tone === "scripture" ? `\n${pick(banks.scriptureClose)}` : ""),
      `${closer}`,
    ].filter(Boolean).join("\n\n");

    if (length === "long") return long;
    if (length === "medium") return medium;
    return short;
  };

  // Saved moments
  const loadSaves = () => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveSaves = (arr) => localStorage.setItem(LS_KEY, JSON.stringify(arr));

  const renderSaves = () => {
    const arr = loadSaves();
    if (!arr.length) {
      els.savedList.innerHTML = `<div class="saved-item"><div class="txt" style="color:rgba(255,255,255,.70)">No saved moments yet. Generate one and hit “Save”.</div></div>`;
      return;
    }

    els.savedList.innerHTML = arr.map((it, idx) => {
      return `
        <div class="saved-item">
          <div class="meta">
            <span class="chip">${it.tone}</span>
            <span class="chip">${it.length}</span>
            <span class="chip chip-soft">${it.stamp}</span>
          </div>
          <div class="txt">${escapeHtml(it.text)}</div>
          <div class="mini-actions">
            <button class="btn tiny" data-act="copy" data-idx="${idx}">📋 Copy</button>
            <button class="btn tiny" data-act="load" data-idx="${idx}">↩️ Load</button>
            <button class="btn tiny danger" data-act="del" data-idx="${idx}">🗑️ Delete</button>
          </div>
        </div>
      `;
    }).join("");
  };

  const escapeHtml = (s) =>
    s.replaceAll("&", "&amp;")
     .replaceAll("<", "&lt;")
     .replaceAll(">", "&gt;");

  const currentStory = () => els.storyText.textContent || "";

  const setStory = (txt) => {
    els.storyText.textContent = txt;
    setChips();
  };

  const toast = (msg) => {
    // lightweight toast
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.position = "fixed";
    t.style.left = "50%";
    t.style.bottom = "18px";
    t.style.transform = "translateX(-50%)";
    t.style.padding = "10px 12px";
    t.style.borderRadius = "12px";
    t.style.border = "1px solid rgba(255,255,255,.18)";
    t.style.background = "rgba(0,0,0,.45)";
    t.style.backdropFilter = "blur(10px)";
    t.style.color = "rgba(255,255,255,.92)";
    t.style.zIndex = "50";
    t.style.boxShadow = "0 14px 40px rgba(0,0,0,.35)";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1400);
  };

  const doCopy = async (txt) => {
    try {
      await navigator.clipboard.writeText(txt);
      toast("Copied!");
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("Copied!");
    }
  };

  const doDownload = (txt) => {
    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `gifnar-legacy-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 400);
  };

  // Wire up events
  const generate = () => setStory(buildStory());

  els.btnGenerate.addEventListener("click", generate);
  els.tone.addEventListener("change", () => { setChips(); generate(); });
  els.length.addEventListener("change", () => { setChips(); generate(); });

  els.btnCopy.addEventListener("click", () => {
    const txt = currentStory().trim();
    if (!txt) return toast("Nothing to copy yet.");
    doCopy(txt);
  });

  els.btnSave.addEventListener("click", () => {
    const txt = currentStory().trim();
    if (!txt) return toast("Generate a moment first.");
    const arr = loadSaves();
    arr.unshift({
      tone: els.tone.value,
      length: els.length.value,
      stamp: nowStamp(),
      text: txt,
    });
    // keep last 20
    saveSaves(arr.slice(0, 20));
    renderSaves();
    toast("Saved!");
  });

  els.btnDownload.addEventListener("click", () => {
    const txt = currentStory().trim();
    if (!txt) return toast("Generate a moment first.");
    doDownload(txt);
  });

  els.btnClearSaves.addEventListener("click", () => {
    localStorage.removeItem(LS_KEY);
    renderSaves();
    toast("Cleared.");
  });

  els.savedList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const act = btn.dataset.act;
    const arr = loadSaves();
    const item = arr[idx];
    if (!item) return;

    if (act === "copy") doCopy(item.text);
    if (act === "load") {
      els.tone.value = item.tone;
      els.length.value = item.length;
      setStory(item.text);
      toast("Loaded.");
    }
    if (act === "del") {
      arr.splice(idx, 1);
      saveSaves(arr);
      renderSaves();
      toast("Deleted.");
    }
  });

  els.btnUseDetails.addEventListener("click", () => {
    custom = {
      who: els.who.value,
      where: els.where.value,
      service: els.service.value,
      virtue: els.virtue.value,
      customLine: els.customLine.value,
    };
    saveDetails();
    toast("Details saved.");
    generate();
  });

  els.btnResetDetails.addEventListener("click", () => {
    custom = { who:"", where:"", service:"", virtue:"", customLine:"" };
    saveDetails();
    els.who.value = "";
    els.where.value = "";
    els.service.value = "";
    els.virtue.value = "";
    els.customLine.value = "";
    toast("Reset.");
    generate();
  });

  // Init
  loadDetails();
  setChips();
  renderSaves();
  // Generate first story on load
  setTimeout(generate, 120);
})();