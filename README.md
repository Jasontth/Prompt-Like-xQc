# promptlikexqc

The site is **[promptlikexqc.com](https://promptlikexqc.com)**.

welcome to the real man's prompt. Paste a normal coding prompt, pick a rage level (1 to 5), tick any specialty boxes, and hit **xQc-ify** to get one unindented, voice-recorded xQc vibe-coding rant back.

Made by Jason Tsang: [X @jasonwth0](https://x.com/jasonwth0) · [GitHub @Jasontth](https://github.com/Jasontth)

Unofficial parody tool. Not affiliated with xQc, OpenAI, or Anthropic.

## How it works

- `src/worker.js` is a Cloudflare Worker. It handles:
  - `GET /api/lore`: rage level info, lore clips for the optional pin list, models, and specialty blocks.
  - `POST /api/xqcify`: body `{ prompt, rageLevel, selectedClips, specialty, model }`. It calls Workers AI through the `AI` binding and returns `{ output, clipsReferenced, rageLevel, model, specialty, specialtyAppended, wordCount }`.
- Everything else is served from `public/` through the `ASSETS` binding.
- Specialty ids: `aaa_game_words`, `hallucinate`, `zerg_it`, `agents_128`. Each checked block is written into the system prompt. After generation the Worker checks the rant, and if a checked block is missing it appends it, then flattens the result back into one unindented block.
- If the model stops well short of the level's word target, the Worker asks it once to continue the rant.

## Project layout

```
src/worker.js          Worker (API + asset serving)
public/index.html       Page
public/config.js        APP_CONFIG (owner settings)
public/app.js           Front-end logic
public/media/recent/    Recent December 2026 xQc vibe-coding clips
wrangler.jsonc          Worker name, assets, AI binding, custom domains
```

## Changing APP_CONFIG

All the page settings are in one map, `window.APP_CONFIG`, in [`public/config.js`](public/config.js). The map is never shown on the page. To change something, edit that file (or paste the map into chat with an assistant and ask for the edit), then redeploy.

| Key | What it does |
| --- | --- |
| `model` | Workers AI model id used when Settings is hidden. |
| `defaultRageLevel` | Rage level selected on load (1 to 5). |
| `header` | The `h1` text. Keep it `welcome to the real man's prompt`. |
| `ui.showSettings` | Show the hidden "Settings: Custom GIF URLs & Model" panel. |
| `ui.showClipsWovenIn` | Show the hidden "Clips woven in" line under the output. |
| `ui.showClipPicker` | Show the optional "Pin specific xQc stream clips" list. |
| `ui.showSpecialtyCheckboxes` | Show the AAA game / hallucinate / ZERG IT / 128 agents checkboxes. |
| `ui.showWallOfFame` | Kept `false`. There is no wall of fame. |
| `media.input`, `media.output`, `media.footer`, `media.rage1`..`rage5` | Starting clip for each slot (the rotation starts from these). |
| `media.processing` | The two clips shown while generating (lock in + sped-up Adonis). |
| `media.processingPlaybackRate` | Playback rate for processing clips that are videos. `clip-adonis-fast.webp` is already sped up, so this is `1`. |
| `rotateClips`, `rotateIntervalMs` | Turn the recent-clip rotation on or off, and set how often it changes (default 4000 ms). |
| `recentClipPool` | Clips rotated through the input, output, footer and rage face. |
| `specialtyCheckboxes` | Labels and ids of the four specialty checkboxes. `danger: true` styles one like a red danger button. |
| `processingMessages` | Status lines cycled while generating ("be quiet, let claude cook"). |
| `rageLevels` | Name and description shown for each rage level. |
| `links.x`, `links.github` | Footer profile links. |

## Run locally

```sh
npx wrangler dev
```

Workers AI needs a Cloudflare login (`npx wrangler login`) for generation to work locally.

## Deploy

```sh
npx wrangler deploy
```

`wrangler.jsonc` attaches the custom domains `promptlikexqc.com` and `www.promptlikexqc.com`.

## License

[MIT](LICENSE)
