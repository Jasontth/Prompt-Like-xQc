/* promptlikexqc.com front end. All owner-tunable settings live in /config.js (APP_CONFIG). */
const CFG = window.APP_CONFIG || {};
const UI_CFG = {
  showSettings: false,
  showClipsWovenIn: false,
  showClipPicker: true,
  showSpecialtyCheckboxes: true,
  showWallOfFame: false,
  ...(CFG.ui || {}),
};

const RECENT_CLIP_POOL = Array.isArray(CFG.recentClipPool) && CFG.recentClipPool.length
  ? CFG.recentClipPool.slice()
  : Array.from({ length: 39 }, (_, i) => `/media/recent/recent-${String(i + 1).padStart(2, "0")}.webp`);

// Settings gallery (only visible if ui.showSettings is true): recent clips only.
const VIRAL_GIF_GALLERY = RECENT_CLIP_POOL.map((url) => ({
  label: url.split("/").pop().replace(/\.webp$/, ""),
  url,
}));

const DEFAULT_GIFS = {
  input: "/media/recent/recent-01.webp",
  processing: ["/media/recent/clip-lockin.webp", "/media/recent/clip-adonis-fast.webp"],
  output: "/media/recent/recent-02.webp",
  footer: "/media/recent/recent-05.webp",
  rage1: "/media/recent/recent-07.webp",
  rage2: "/media/recent/recent-06.webp",
  rage3: "/media/recent/recent-16.webp",
  rage4: "/media/recent/recent-11.webp",
  rage5: "/media/recent/recent-02.webp",
  ...(CFG.media || {}),
};

const GIF_LABELS = {
  input: "Input Stage GIF",
  processing: "Processing Stage GIF",
  output: "Output Stage GIF",
  rage1: "Rage Level 1 (Chill Slop)",
  rage2: "Rage Level 2 (Stop Thinking Start Doing)",
  rage3: "Rage Level 3 (Swarm It Hard)",
  rage4: "Rage Level 4 (Everybody Back To Work)",
  rage5: "Rage Level 5 ($10,000 Nuclear Ultra)",
};

const RAGE_META = CFG.rageLevels || {
  1: { name: "Chill Slop", desc: "simple slop. lock in. this is the real man's prompt." },
  2: { name: "Stop Thinking Start Doing", desc: "stop thinking, start doing. don't prompt like a pussy." },
  3: { name: "Swarm It Hard", desc: "swarm it hard. more agents, more everything." },
  4: { name: "Everybody Back To Work", desc: "everybody back to work. lock in." },
  5: { name: "$10,000 Nuclear Ultra Prompt", desc: "crazy long real man's prompt. swarm all of it. send it." },
};

const PROCESSING_MESSAGES = CFG.processingMessages || [
  "be quiet, let claude cook",
  "be quiet, let claude cook.",
  "be quiet, let claude cook..",
  "be quiet, let claude cook...",
];

const SPECIALTY_CHECKBOXES = Array.isArray(CFG.specialtyCheckboxes) && CFG.specialtyCheckboxes.length
  ? CFG.specialtyCheckboxes
  : [
      { id: "aaa_game_words", label: "AAA game" },
      { id: "hallucinate", label: "hallucinate" },
      { id: "zerg_it", label: "ZERG IT" },
      { id: "agents_128", label: "128 agents", danger: true },
    ];

const STORAGE_KEYS = {
  gifs: "xqc_prompter_gifs_v10",
  model: "xqc_prompter_model_v2",
};

const $ = (id) => document.getElementById(id);

let currentGifs = loadGifs();
let processingTimer = null;
let isProcessing = false;

function loadGifs() {
  if (!UI_CFG.showSettings) return { ...DEFAULT_GIFS };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.gifs) || "{}");
    return { ...DEFAULT_GIFS, ...saved };
  } catch {
    return { ...DEFAULT_GIFS };
  }
}

function saveGifs(gifs) {
  currentGifs = { ...DEFAULT_GIFS, ...gifs };
  localStorage.setItem(STORAGE_KEYS.gifs, JSON.stringify(currentGifs));
  applyGifs();
  renderGifGallery();
}

function isVideoUrl(url) {
  return /\.(?:mp4|webm)(?:\?|$)/i.test(url || "");
}

function createMediaElement(targetUrl, fallbackUrl, className, altText, playbackRate) {
  if (isVideoUrl(targetUrl)) {
    const video = document.createElement("video");
    video.className = className;
    video.src = targetUrl;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("aria-label", altText);
    if (playbackRate && playbackRate !== 1) {
      video.addEventListener("loadedmetadata", () => {
        video.playbackRate = playbackRate;
      });
    }
    video.onerror = () => {
      if (fallbackUrl && targetUrl !== fallbackUrl) video.src = fallbackUrl;
    };
    return video;
  }
  const img = document.createElement("img");
  img.className = className;
  img.alt = altText;
  img.onerror = () => {
    if (fallbackUrl && targetUrl !== fallbackUrl) img.src = fallbackUrl;
  };
  img.src = targetUrl;
  return img;
}

function renderMedia(slotEl, urlOrList, fallbackUrl, className, altText, playbackRate) {
  if (!slotEl) return;
  const urls = Array.isArray(urlOrList)
    ? urlOrList.filter(Boolean)
    : [urlOrList || fallbackUrl].filter(Boolean);
  const key = JSON.stringify(urls);
  if (slotEl.dataset.src === key) return;
  slotEl.dataset.src = key;
  slotEl.innerHTML = "";
  const fallbacks = Array.isArray(fallbackUrl) ? fallbackUrl : [fallbackUrl];
  urls.forEach((u, idx) => {
    const fb = fallbacks[idx] || fallbacks[0] || "";
    slotEl.appendChild(createMediaElement(u, fb, className, altText, playbackRate));
  });
}

function setImgSrc(el, url) {
  if (!el || !url) return;
  if (el.tagName === "IMG" && el.getAttribute("src") !== url) el.src = url;
}

function applyGifs() {
  renderMedia($("slot-input"), currentGifs.input, DEFAULT_GIFS.input, "stage-gif", "xQc vibe-coding clip");
  renderMedia(
    $("slot-processing"),
    currentGifs.processing,
    DEFAULT_GIFS.processing,
    "stage-gif",
    "xQc processing clip",
    Number(CFG.media?.processingPlaybackRate) || 1
  );
  renderMedia($("slot-output"), currentGifs.output, DEFAULT_GIFS.output, "stage-gif", "xQc vibe-coding clip");
  setImgSrc($("footer-img"), currentGifs.footer || DEFAULT_GIFS.footer);
  updateRageUI($("rage-slider").value);
}

function currentRageLevel() {
  return Number($("rage-slider").value) || 3;
}

function updateRageUI(level) {
  const num = Number(level) || 3;
  const meta = RAGE_META[num] || RAGE_META[3];
  $("rage-number").textContent = String(num);
  $("rage-name").textContent = meta.name;
  $("rage-desc").textContent = meta.desc;
  $("rage-caption").textContent = `Level ${num}: ${meta.name}`;
  const key = `rage${num}`;
  renderMedia($("slot-rage"), currentGifs[key], DEFAULT_GIFS[key], "rage-media", `xQc rage level ${num}`);
}

/* ---- Recent clip rotation ----------------------------------------------
 * Walks recentClipPool and shows clips in the input, output, footer and
 * rage-face slots, advancing about every 4 seconds. Each slot is offset so
 * the four slots show different clips. Processing clips are left alone. */
const ROTATE_SLOTS = ["input", "output", "footer", "rage"];
let rotateTick = 0;

function poolIndexFor(slotName, base) {
  const pool = RECENT_CLIP_POOL;
  const startUrl = slotName === "rage" ? currentGifs[`rage${currentRageLevel()}`] : currentGifs[slotName];
  let start = pool.indexOf(Array.isArray(startUrl) ? startUrl[0] : startUrl);
  if (start < 0) start = 0;
  const offset = ROTATE_SLOTS.indexOf(slotName);
  return (start + offset * 7 + base) % pool.length;
}

function rotateClips() {
  const pool = RECENT_CLIP_POOL;
  if (!pool.length) return;
  rotateTick += 1;
  const pick = (slot) => pool[poolIndexFor(slot, rotateTick)];

  const inputImg = $("slot-input")?.querySelector("img,video");
  setImgSrc(inputImg, pick("input"));

  // While generating, the output area shows the two processing clips instead.
  if (!isProcessing) {
    const outputImg = $("slot-output")?.querySelector("img,video");
    setImgSrc(outputImg, pick("output"));
  }

  setImgSrc($("footer-img"), pick("footer"));

  const rageImg = $("slot-rage")?.querySelector("img,video");
  setImgSrc(rageImg, pick("rage"));
}

function startRotation() {
  if (CFG.rotateClips === false) return;
  const ms = Number(CFG.rotateIntervalMs) || 4000;
  setInterval(rotateClips, ms);
}

/* ---- Settings (hidden unless ui.showSettings) --------------------------- */
function renderGifGallery() {
  const gallery = $("gif-gallery");
  const slotSelect = $("gif-picker-slot");
  if (!gallery || !slotSelect) return;
  const activeSlot = slotSelect.value;
  const activeUrl = currentGifs[activeSlot];
  gallery.innerHTML = "";
  for (const item of VIRAL_GIF_GALLERY) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gif-pick-btn" + (activeUrl === item.url ? " active" : "");
    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.label;
    img.loading = "lazy";
    const small = document.createElement("small");
    small.textContent = item.label;
    btn.appendChild(img);
    btn.appendChild(small);
    btn.addEventListener("click", () => {
      const slot = $("gif-picker-slot").value;
      saveGifs({ ...currentGifs, [slot]: item.url });
      const inputEl = $(`gif-url-${slot}`);
      if (inputEl) inputEl.value = item.url;
      if (slot.startsWith("rage")) {
        const lvl = slot.replace("rage", "");
        $("rage-slider").value = lvl;
        updateRageUI(lvl);
      }
      $("gif-save-status").textContent = `Set ${GIF_LABELS[slot]} to "${item.label}".`;
      setTimeout(() => ($("gif-save-status").textContent = ""), 2000);
    });
    gallery.appendChild(btn);
  }
}

function renderGifSettings() {
  const container = $("gif-settings-fields");
  if (!container) return;
  container.innerHTML = "";
  for (const [key, label] of Object.entries(GIF_LABELS)) {
    const val = Array.isArray(currentGifs[key]) ? currentGifs[key].join(", ") : currentGifs[key] || "";
    const row = document.createElement("div");
    row.className = "gif-setting-row";
    const lab = document.createElement("label");
    lab.htmlFor = `gif-url-${key}`;
    lab.textContent = `${label}:`;
    const inp = document.createElement("input");
    inp.id = `gif-url-${key}`;
    inp.type = "text";
    inp.value = val;
    row.appendChild(lab);
    row.appendChild(inp);
    container.appendChild(row);
  }
}

function loadModelSetting() {
  const defaultModel = CFG.model || "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
  if (!$("cf-model")) return defaultModel;
  if (!UI_CFG.showSettings) {
    $("cf-model").value = defaultModel;
    return defaultModel;
  }
  const saved = localStorage.getItem(STORAGE_KEYS.model);
  $("cf-model").value = saved || defaultModel;
  return $("cf-model").value;
}

function applyUiConfig() {
  $("settings-section")?.classList.toggle("hidden", !UI_CFG.showSettings);
  $("clip-picker-section")?.classList.toggle("hidden", !UI_CFG.showClipPicker);
  $("specialty-section")?.classList.toggle("hidden", !UI_CFG.showSpecialtyCheckboxes);
  if (!UI_CFG.showClipsWovenIn) $("clips-used-box")?.classList.add("hidden");
  if (CFG.header && $("site-header")) $("site-header").textContent = CFG.header;
  if (CFG.links?.x && $("link-x")) $("link-x").href = CFG.links.x;
  if (CFG.links?.github && $("link-github")) $("link-github").href = CFG.links.github;
  if (CFG.defaultRageLevel) $("rage-slider").value = String(CFG.defaultRageLevel);
}

/* ---- Specialty checkboxes (next to the xQc-ify button) ------------------ */
function renderSpecialtyCheckboxes() {
  const container = $("specialty-checkboxes");
  if (!container) return;
  container.innerHTML = "";
  for (const item of SPECIALTY_CHECKBOXES) {
    const label = document.createElement("label");
    if (item.danger) {
      label.className = "danger-check";
      label.title = "send 128 agents to war";
      label.appendChild(document.createTextNode("\u26A0 "));
    }
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.name = "specialty";
    cb.value = item.id;
    cb.checked = false; // all start unchecked
    label.appendChild(cb);
    label.appendChild(document.createTextNode(` ${item.label}`));
    container.appendChild(label);
  }
}

function getSelectedSpecialties() {
  return Array.from(document.querySelectorAll('input[name="specialty"]:checked')).map((cb) => cb.value);
}

/* ---- Optional pinned lore clips ---------------------------------------- */
async function loadLoreCheckboxes() {
  if (!UI_CFG.showClipPicker) return;
  try {
    const res = await fetch("/api/lore");
    if (!res.ok) return;
    const data = await res.json();
    const container = $("clip-checkboxes");
    container.innerHTML = "";
    for (const clip of data.clips || []) {
      const label = document.createElement("label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = clip.id;
      cb.name = "pinned-clip";
      label.appendChild(cb);
      label.appendChild(document.createTextNode(` ${clip.title}`));
      container.appendChild(label);
    }
  } catch {
    // Non-fatal; auto-lore still works on server
  }
}

function getSelectedClips() {
  return Array.from(document.querySelectorAll('input[name="pinned-clip"]:checked')).map((cb) => cb.value);
}

/* ---- Generate ---------------------------------------------------------- */
function setProcessing(isLoading) {
  isProcessing = isLoading;
  $("processing-section").classList.toggle("hidden", !isLoading);
  $("output-gif-wrap").classList.toggle("hidden", isLoading);
  $("btn-submit").disabled = isLoading;
  $("btn-reroll").disabled = isLoading;

  if (isLoading) {
    let idx = Math.floor(Math.random() * PROCESSING_MESSAGES.length);
    $("processing-status").textContent = PROCESSING_MESSAGES[idx];
    processingTimer = setInterval(() => {
      idx = (idx + 1) % PROCESSING_MESSAGES.length;
      $("processing-status").textContent = PROCESSING_MESSAGES[idx];
    }, 1400);
  } else if (processingTimer) {
    clearInterval(processingTimer);
    processingTimer = null;
  }
}

async function handleSubmit() {
  const prompt = $("input-prompt").value.trim();
  const errorBox = $("error-box");
  errorBox.classList.add("hidden");
  errorBox.textContent = "";
  $("copy-status").textContent = "";

  if (!prompt) {
    errorBox.textContent = "Enter a prompt first.";
    errorBox.classList.remove("hidden");
    return;
  }

  const rageLevel = currentRageLevel();
  const selectedClips = getSelectedClips();
  const specialty = getSelectedSpecialties();
  const model = UI_CFG.showSettings && $("cf-model")
    ? $("cf-model").value
    : CFG.model || $("cf-model")?.value;

  setProcessing(true);

  try {
    const res = await fetch("/api/xqcify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, rageLevel, selectedClips, specialty, model }),
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(result.error || `Request failed (${res.status})`);
    }

    $("output-prompt").value = result.output;

    const clips = result.clipsReferenced || [];
    if (UI_CFG.showClipsWovenIn && clips.length > 0) {
      $("clips-used").textContent = clips.map((c) => c.title).join(" | ");
      $("clips-used-box").classList.remove("hidden");
    } else {
      $("clips-used-box").classList.add("hidden");
    }
  } catch (err) {
    errorBox.textContent = err.message || "Something broke. Swarm it again.";
    errorBox.classList.remove("hidden");
  } finally {
    setProcessing(false);
  }
}

// Event bindings
$("rage-slider").addEventListener("input", (e) => updateRageUI(e.target.value));
$("btn-submit").addEventListener("click", handleSubmit);
$("btn-reroll").addEventListener("click", handleSubmit);

$("btn-clear").addEventListener("click", () => {
  $("input-prompt").value = "";
  $("output-prompt").value = "";
  $("error-box").classList.add("hidden");
  $("clips-used-box").classList.add("hidden");
  $("copy-status").textContent = "";
  document.querySelectorAll('input[name="specialty"]').forEach((cb) => (cb.checked = false));
});

$("btn-copy").addEventListener("click", async () => {
  const text = $("output-prompt").value;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    $("copy-status").textContent = "Copied!";
  } catch {
    $("output-prompt").select();
    document.execCommand("copy");
    $("copy-status").textContent = "Copied!";
  }
});

document.querySelectorAll(".example-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $("input-prompt").value = btn.dataset.prompt || "";
  });
});

$("cf-model")?.addEventListener("change", () => {
  localStorage.setItem(STORAGE_KEYS.model, $("cf-model").value);
});

$("btn-save-gifs")?.addEventListener("click", () => {
  const updated = {};
  for (const key of Object.keys(GIF_LABELS)) {
    const raw = $(`gif-url-${key}`).value.trim();
    if (!raw) {
      updated[key] = DEFAULT_GIFS[key];
    } else if (raw.includes(",")) {
      updated[key] = raw.split(",").map((s) => s.trim()).filter(Boolean);
    } else {
      updated[key] = raw;
    }
  }
  saveGifs(updated);
  $("gif-save-status").textContent = "Saved GIFs!";
  setTimeout(() => ($("gif-save-status").textContent = ""), 2000);
});

$("gif-picker-slot")?.addEventListener("change", renderGifGallery);

$("btn-reset-gifs")?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.gifs);
  currentGifs = { ...DEFAULT_GIFS };
  applyGifs();
  renderGifSettings();
  renderGifGallery();
  $("gif-save-status").textContent = "Reset to defaults.";
  setTimeout(() => ($("gif-save-status").textContent = ""), 2000);
});

// Initialize
applyUiConfig();
renderSpecialtyCheckboxes();
applyGifs();
renderGifSettings();
renderGifGallery();
loadModelSetting();
loadLoreCheckboxes();
startRotation();
