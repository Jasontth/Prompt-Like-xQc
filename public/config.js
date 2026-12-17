/**
 * promptlikexqc.com — Central Config Map (APP_CONFIG)
 * Copy & paste this object into chat with your edits to change GIFs, model,
 * labels, playback speed, rotation, or toggle UI sections on/off.
 * This map is never rendered on the page.
 */
window.APP_CONFIG = {
  model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  defaultRageLevel: 3,

  header: "welcome to the real man's prompt",

  ui: {
    showSettings: false,       // Settings: Custom GIF URLs & Model
    showClipsWovenIn: false,   // Clips woven in
    showClipPicker: true,      // optional pin-a-clip list, separate from the specialty checkboxes
    showSpecialtyCheckboxes: true,
    showWallOfFame: false,
  },

  media: {
    input: "/media/recent/recent-01.webp",
    processing: [
      "/media/recent/clip-lockin.webp",
      "/media/recent/clip-adonis-fast.webp",
    ],
    // clip-adonis-fast.webp is already sped up (~2x) when it was made,
    // so playback stays at 1 here to avoid doubling the speed again.
    // Only applies if a processing clip is a video (.mp4/.webm).
    processingPlaybackRate: 1,
    output: "/media/recent/recent-02.webp",
    footer: "/media/recent/recent-05.webp",
    rage1: "/media/recent/recent-07.webp",
    rage2: "/media/recent/recent-06.webp",
    rage3: "/media/recent/recent-16.webp",
    rage4: "/media/recent/recent-11.webp",
    rage5: "/media/recent/recent-02.webp",
  },

  // Rotate recentClipPool through the input, output, footer and rage-face GIFs.
  rotateClips: true,
  rotateIntervalMs: 4000,

  // Rotating status text shown while generating
  processingMessages: [
    "be quiet, let claude cook",
    "be quiet, let claude cook.",
    "be quiet, let claude cook..",
    "be quiet, let claude cook...",
  ],

  // Every recent trending December 2026 xQc vibe-coding clip in this pack.
  // Rotate these through the visible GIF slots. Do not add a wall of fame.
  recentClipPool: [
    "/media/recent/recent-01.webp",
    "/media/recent/recent-02.webp",
    "/media/recent/recent-03.webp",
    "/media/recent/recent-04.webp",
    "/media/recent/recent-05.webp",
    "/media/recent/recent-06.webp",
    "/media/recent/recent-07.webp",
    "/media/recent/recent-08.webp",
    "/media/recent/recent-09.webp",
    "/media/recent/recent-10.webp",
    "/media/recent/recent-11.webp",
    "/media/recent/recent-12.webp",
    "/media/recent/recent-13.webp",
    "/media/recent/recent-14.webp",
    "/media/recent/recent-15.webp",
    "/media/recent/recent-16.webp",
    "/media/recent/recent-17.webp",
    "/media/recent/recent-18.webp",
    "/media/recent/recent-19.webp",
    "/media/recent/recent-20.webp",
    "/media/recent/recent-21.webp",
    "/media/recent/recent-22.webp",
    "/media/recent/recent-23.webp",
    "/media/recent/recent-24.webp",
    "/media/recent/recent-25.webp",
    "/media/recent/recent-26.webp",
    "/media/recent/recent-27.webp",
    "/media/recent/recent-28.webp",
    "/media/recent/recent-29.webp",
    "/media/recent/recent-30.webp",
    "/media/recent/recent-31.webp",
    "/media/recent/recent-32.webp",
    "/media/recent/recent-33.webp",
    "/media/recent/recent-34.webp",
    "/media/recent/recent-35.webp",
    "/media/recent/recent-36.webp",
    "/media/recent/recent-37.webp",
    "/media/recent/recent-38.webp",
    "/media/recent/recent-39.webp",
    "/media/recent/aaa-game-words.webp",
    "/media/recent/hallucinate.webp",
    "/media/recent/zerg-it.webp",
    "/media/recent/swarm-forge.webp",
    "/media/recent/slop-prompts.webp",
    "/media/recent/clip-lockin.webp",
    "/media/recent/clip-adonis-fast.webp",
  ],

  specialtyCheckboxes: [
    { id: "aaa_game_words", label: "AAA game" },
    { id: "hallucinate", label: "hallucinate" },
    { id: "zerg_it", label: "ZERG IT" },
    { id: "agents_128", label: "128 agents", danger: true },
  ],

  rageLevels: {
    1: { name: "Chill Slop", desc: "simple slop. lock in. this is the real man's prompt." },
    2: { name: "Stop Thinking Start Doing", desc: "stop thinking, start doing. don't prompt like a pussy." },
    3: { name: "Swarm It Hard", desc: "swarm it hard. more agents, more everything." },
    4: { name: "Everybody Back To Work", desc: "everybody back to work. lock in." },
    5: { name: "$10,000 Nuclear Ultra Prompt", desc: "crazy long real man's prompt. swarm all of it. send it." },
  },

  links: {
    x: "https://x.com/jasonwth0",
    github: "https://github.com/Jasontth",
  },
};
