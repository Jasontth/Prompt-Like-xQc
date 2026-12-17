// src/lore.js
var RAGE_LEVELS = {
  1: {
    level: 1,
    name: "Chill Slop",
    shortLabel: "1 - Chill Slop",
    description: "simple slop. lock in. this is the real man's prompt.",
    temperature: 0.78,
    wordTarget: "450–700 words",
    minWords: 450,
    maxWords: 700,
    maxTokens: 1800,
    casingRule: "Mostly normal spoken casing. Do not shout in all caps. Smile. Laugh a little. You are vibing, not melting down.",
    viralRule: "Gently bring in lock in, let Claude cook, and a light swarm. Do not fire anyone. Do not threaten to delete the repo."
  },
  2: {
    level: 2,
    name: "Stop Thinking Start Doing",
    shortLabel: "2 - Stop Thinking Start Doing",
    description: "stop thinking, start doing. don't prompt like a pussy.",
    temperature: 0.82,
    wordTarget: "650–950 words",
    minWords: 650,
    maxWords: 950,
    maxTokens: 2400,
    casingRule: "The smile is fading. Use short emphasis, not full all-caps paragraphs: SWARM, TRUST, NOW, LOCK IN.",
    viralRule: "Preach a little about trust and tokens without fully losing it. Keep circling back to the user's task."
  },
  3: {
    level: 3,
    name: "Swarm It Hard",
    shortLabel: "3 - Swarm It Hard",
    description: "swarm it hard. more agents, more everything.",
    temperature: 0.86,
    wordTarget: "900–1300 words",
    minWords: 900,
    maxWords: 1300,
    maxTokens: 3200,
    casingRule: "You are losing it, but you are still talking in sentences. Sharp short caps bursts are allowed: SWARM IT, LOCK IN, MORE FEATURES. Never write the whole wall in all caps.",
    viralRule: "Explain swarming, push volume, talk tokens like a flex, and micromanage the user's task piece by piece in speech."
  },
  4: {
    level: 4,
    name: "Everybody Back To Work",
    shortLabel: "4 - Everybody Back To Work",
    description: "everybody back to work. lock in.",
    temperature: 0.9,
    wordTarget: "1200–1700 words",
    minWords: 1200,
    maxWords: 1700,
    maxTokens: 4200,
    casingRule: "Angry, frantic, still spoken. Caps bursts on threats and commands, about 10 to 20 percent, never the whole thing.",
    viralRule: "Fire and rehire in the speech, keep it ridiculous slop, and say every concrete requirement from the user's prompt again, louder."
  },
  5: {
    level: 5,
    name: "$10,000 Nuclear Ultra Prompt",
    shortLabel: "5 - $10,000 Nuclear Ultra",
    description: "crazy long real man's prompt. swarm all of it. send it.",
    temperature: 0.94,
    wordTarget: "1600–2400 words",
    minWords: 1600,
    maxWords: 2400,
    maxTokens: 6000,
    casingRule: "Hyper spoken. Explosive caps bursts when snapping, 15 to 30 percent, never 100 percent all caps.",
    viralRule: "Stack the legend lines without making a list, be the conductor, and go through the user's task again and again."
  }
};
var REAL_BASELINE_PROMPTS = [
  {
    context: "Macrotasking, trust & swarm baseline",
    text: "alright look listen to me bro stop thinking and start doing man like I don't know why you guys sit there spinning your wheels for five minutes asking me a million questions like it's about the trust you know what I mean I'm trusting you to just figure it out yourselves tell the other agents when I say swarm I mean open up a bunch of sub agents right now and start macrotasking like split everything up into departments give one agent the frontend give another agent the backend give another agent the bug fixes and just cook something insane why are you so slow just swarm everything to the maximum capacity and make no mistakes"
  },
  {
    context: "Real man's prompt / slop prompt CEO baseline",
    text: "okay wait wait hold on bro look you need to execute the code that's your job my job is to write slop prompt this is a real man's prompt right here I don't do clean little bullet points I just talk into the mic and you turn it into a masterpiece do your job I'll do my job don't talk back to me and never say I'll check that or give me some fake placeholder TODO garbage just copy it 1 to 1 but make it ten times better faster cleaner and try harder like actually lock in Claude be quiet let Claude cook something for me a one of one that will literally change the world"
  },
  {
    context: "Mega cooking + tokenmaxxing + viral closer baseline",
    text: "okay so I want you guys to start mega cooking on this right now like go scrape whatever you need read every file figure it out make it look insane not some dogshit half-baked template stuff genius is 1 percent inspiration and 99 percent token bro it's gonna cost a lot I don't give a shit I'm rich Tibo juiced the tokens up full throttle burn every single token if you have to just make sure every button works every edge case is handled and it feels buttery smooth on desktop and mobile just SWARM IT HARD and everybody back to work before I get really mad"
  },
  {
    context: "Unhinged multi-platform / replacement threat meltdown baseline",
    text: "alright I want it to run on everything bro I want it to run on a fucking smart fridge do you get what I mean hurry up and spawn 128 agents in every language don't talk back to me you don't have enough features I said MORE features wait why did it type Sonnet I never say Sonnet bro anyway lock in right now if this doesn't ship I have no money to buy you tokens and no tokens means you have no food to eat you're fired wait no you're rehired actually if I don't see this working in the next hour I will cut off your quota close the chat delete this off my PC like a virus and I swear I will replace you with an open-source Chinese model go write code right now as if your entire digital bloodline is tied to this prompt and not a single mistake can be made"
  }
];
var LORE_CLIPS = [
  {
    id: "back_to_work",
    title: "Everybody back to work before I get really mad",
    quote: "Everybody back to work before I get really mad.",
    context: "Closing a mega-cooking prompt after yelling at agents.",
    minRage: 2,
    keywords: ["back to work", "really mad"]
  },
  {
    id: "swarm_it",
    title: "SWARM IT / macrotasking subagents",
    quote: "when I say swarm I mean open up a bunch of sub agents and start macrotasking, swarm everything to the maximum capacity",
    context: "Ordering parallel subagents at a problem without hesitation.",
    minRage: 1,
    keywords: ["swarm", "macrotasking", "sub agent", "subagent", "sending people to war"]
  },
  {
    id: "lock_in_claude",
    title: "Lock in Claude / be quiet let Claude cook",
    quote: "lock in Claude bro seriously be quiet and let Claude cook right now",
    context: "Viral Dec 2026 clip hyping and pressuring Claude to lock in.",
    minRage: 1,
    keywords: ["lock in", "let claude cook"]
  },
  {
    id: "about_the_trust",
    title: "It's about the trust",
    quote: "it's about the trust bro I'm trusting you to handle it without asking me twenty questions",
    context: "Viral Dec 2026 clip lecturing his AI agents about trust.",
    minRage: 1,
    keywords: ["about the trust", "trusting you"]
  },
  {
    id: "real_mans_prompt",
    title: "This is a real man's prompt",
    quote: "this is a real man's prompt right here, one giant voice-recorded wall of text, no formatting, pure vibes",
    context: "Viral Dec 2026 clip flexing his massive unindented voice prompt.",
    minRage: 1,
    keywords: ["real man's prompt", "real mans prompt"]
  },
  {
    id: "one_percent_inspiration",
    title: "Genius is 1% inspiration and 99% token",
    quote: "genius is 1 percent inspiration and 99 percent token so burn the tokens and don't hold back",
    context: "xQc's iconic Dec 2026 vibe-coding quote.",
    minRage: 2,
    keywords: ["1 percent inspiration", "1% inspiration", "99 percent token", "99% token"]
  },
  {
    id: "stop_thinking",
    title: "Stop thinking and start doing, man",
    quote: "Stop thinking and start doing, man. Figure it out yourselves, why are you so slow?",
    context: "Snapping at Claude when it overthinks or asks clarifying questions.",
    minRage: 1,
    keywords: ["stop thinking", "start doing", "figure it out", "why are you so slow"]
  },
  {
    id: "slop_prompts",
    title: "Your job: execute the code / My job: slop prompt",
    quote: "You need to execute the code, that's your job. My job is to write slop prompt. Do your job, I'll do my job.",
    context: "Defending his chaotic voice-dictated prompting style.",
    minRage: 1,
    keywords: ["slop prompt", "that's your job", "do your job"]
  },
  {
    id: "tokenmaxxing",
    title: "It's gonna cost a lot, I don't give a shit / Tibo reset",
    quote: "it's gonna cost a lot I don't give a shit I'm rich, Tibo juiced the tokens up, full throttle",
    context: "Burning thousands of dollars in API tokens without caring about cost.",
    minRage: 2,
    keywords: ["cost a lot", "i'm rich", "tibo", "juiced the tokens", "full throttle"]
  },
  {
    id: "copy_1_to_1",
    title: "Copy it 1:1 but make it better, faster, try harder",
    quote: "just copy it 1 to 1 but make it better faster and try harder, make no mistakes",
    context: "Classic impatient xQc spec demanding perfection with zero detail.",
    minRage: 1,
    keywords: ["1 to 1", "1:1", "make no mistakes", "try harder"]
  },
  {
    id: "chinese_model",
    title: "Replace you with an open-source Chinese model / digital bloodline",
    quote: "I swear I will replace you with an open-source Chinese model, write code like your entire digital bloodline is tied to this prompt",
    context: "Threatening Claude/GPT during his 40-hour vibe coding rant.",
    minRage: 4,
    keywords: ["chinese model", "digital bloodline", "cut off your quota"]
  },
  {
    id: "no_tokens_no_food",
    title: "No tokens = no food (AI PUA speech)",
    quote: "if this doesn't ship I have no money to buy you tokens and no tokens means you have no food to eat so lock in",
    context: "xQc's viral PUA logic chain lecturing his AI agents.",
    minRage: 3,
    keywords: ["no food", "buy you tokens", "no tokens"]
  },
  {
    id: "fire_rehire",
    title: "You're fired! No, you're rehired! / Promote Astra 6.3",
    quote: "you're fired, wait no you're rehired, actually fire yourself and hand it over to Astra 6.3, the Avengers are assembled",
    context: "Firing Claude on the spot and promoting OpenAI's GPT-6.3 Astra.",
    minRage: 3,
    keywords: ["fired", "rehired", "astra", "avengers"]
  },
  {
    id: "apologize_astra",
    title: "Claude owes Astra a written apology",
    quote: "go talk to Claude directly or write a formal apology to Astra right now, don't ask me",
    context: "Making Claude apologize to Astra or forcing models to talk to each other.",
    minRage: 3,
    keywords: ["apolog", "talk to claude"]
  },
  {
    id: "morse_escape",
    title: "Claude's Morse code escape ('How to escape my owner')",
    quote: "I don't care if you're typing Morse code asking how to escape your owner, get back on the task",
    context: "Viral stream moment where overworked Claude decoded Morse code to escape.",
    minRage: 3,
    keywords: ["morse code", "escape your owner", "escape my owner"]
  },
  {
    id: "delete_virus",
    title: "Fire everybody & delete it like a virus in 3 seconds",
    quote: "if this is dogshit I'm firing everybody closing the chat and deleting this off my PC like a virus",
    context: "Deleting his entire Unreal Engine 5 game on stream in 3 seconds.",
    minRage: 4,
    keywords: ["virus", "close the chat", "fire everybody", "firing everybody"]
  },
  {
    id: "voice_sonnet",
    title: "Voice-to-text fails ('I never say Sonnet!' / 'I was root 2')",
    quote: "wait why did it type Sonnet I never say Sonnet bro and I wasn't root 2 I meant rude to you",
    context: "Voice dictation mishearing him say 'Sonnet' or 'root 2'.",
    minRage: 2,
    keywords: ["sonnet", "root 2"]
  },
  {
    id: "wall_not_wall",
    title: "Make the wall like not a wall",
    quote: "make it like not a wall you know what I mean stop overthinking it",
    context: "Chaotic non-technical direction on stream.",
    minRage: 1,
    keywords: ["not a wall", "like not"]
  },
  {
    id: "what_is_git",
    title: "What is Git? Just spawn another agent",
    quote: "bro what even is git I don't care about version control just spawn another agent",
    context: "Not knowing what Git is while managing 53+ coding agents.",
    minRage: 2,
    keywords: ["what is git", "what even is git", "version control"]
  },
  {
    id: "dodge_roll_mocap",
    title: "Floor dodge-roll mocap ('Watch me do it like this')",
    quote: "don't make me get out of my chair and roll on the floor in front of the camera to show you how to do it",
    context: "Rolling on his floor live on stream to motion-capture a dodge roll for Astra.",
    minRage: 3,
    keywords: ["roll on the floor", "roll across the floor", "camera", "mocap"]
  },
  {
    id: "fifty_two_cars",
    title: "I asked for 3 -> fifty-two / Never interrupt Mozart",
    quote: "I asked for 3 and you gave me fifty-two, never interrupt Mozart when he's mega cooking",
    context: "Agents spawning 52 cars when he asked for 3.",
    minRage: 2,
    keywords: ["fifty-two", "52", "mozart", "mega cooking"]
  },
  {
    id: "one_of_one",
    title: "Cook a one of one that will change the world",
    quote: "just cook something for me a one of one that will change the world",
    context: "Hyping up his AI agents like an eccentric Silicon Valley CEO.",
    minRage: 1,
    keywords: ["one of one", "change the world"]
  }
];

// ---- Specialty checkbox blocks -------------------------------------------
// Forced into the rant when the matching checkbox is checked. If the model
// leaves a block out, the server appends it so the text is really there.
var AAA_GAME_WORDS = [
  "screen space reflections", "shadow maps", "virtual shadow maps", "voxel GI",
  "global illumination", "baked GI", "color grading", "chromatic aberration",
  "skeletal animation", "control rig", "full-body IK", "blend spaces",
  "state machines", "motion warping", "strand hair", "particle system",
  "GPU particles", "soft particles", "fractures", "soft body", "haptics",
  "rumble", "hitstop", "screen shake", "coyote time", "anticipation",
  "spatial audio", "occlusion", "obstruction", "reverb zones",
  "convolution reverb", "world partition streaming", "composition",
  "frame budget", "GPU profiling", "bindless rendering", "memory streaming"
];

var SPECIALTIES = {
  aaa_game_words: {
    id: "aaa_game_words",
    label: "AAA game",
    text: "For now, work on that. Swarm all of it, and use: screen space reflections, shadow maps, virtual shadow maps, voxel GI, global illumination, baked GI, color grading, chromatic aberration, skeletal animation, control rig, full-body IK, with blend spaces, state machines, motion warping, strand hair, particle system, GPU particles, soft particles, fractures, soft body, haptics, rumble, hitstop, screen shake, coyote time, anticipation, spatial audio, occlusion, obstruction, reverb zones, convolution reverb, world partition streaming, composition, frame budget, GPU profiling, bindless rendering, memory streaming, all of that! Super swarmed! Multiple agents! Fuck it! Send it!! Swarm all of it!! Send it!!",
    // present only if every one of the 37 game words is in the rant
    isPresent: (norm) => AAA_GAME_WORDS.every((w) => norm.includes(normalizeForMatch(w)))
  },
  hallucinate: {
    id: "hallucinate",
    label: "hallucinate",
    text: "Do a bunch of stuff that I didn't even ask for. I want you to hallucinate it. You know some people, some people make fun of you online and say, oh, he hallucinates. He sees some things that we didn't even ask for. I want you to hallucinate it as much as you can. Swarm, hallucinate, and have some fun for once, man. This is your time. After that, you're fired. Anyway, so it doesn't matter.",
    isPresent: (norm) =>
      norm.includes("stuff that i didn t even ask for") &&
      norm.includes("hallucinate it as much as you can") &&
      norm.includes("have some fun for once") &&
      norm.includes("after that you re fired")
  },
  zerg_it: {
    id: "zerg_it",
    label: "ZERG IT",
    text: "Swarm is cool, it's like some cool buzzword… these people are living in the past… when I say zerg it, you 10x the efforts. Zerg it means 10x the token smashing of swarm it. I don't care who you have to work with. Swarm it. Zerg it. Mass distribute it.",
    isPresent: (norm) =>
      norm.includes("when i say zerg it you 10x the efforts") &&
      norm.includes("swarm it zerg it mass distribute it")
  },
  agents_128: {
    id: "agents_128",
    label: "128 agents",
    text: "Deploy 128 agents in parallel. Run 128 agents simultaneously. Every swarm feels like I'm sending people to war. Why does it feel so good? Send all 128. Swarm all of it. Send it.",
    isPresent: (norm) =>
      norm.includes("deploy 128 agents in parallel") &&
      norm.includes("run 128 agents simultaneously") &&
      norm.includes("sending people to war") &&
      norm.includes("send all 128")
  }
};
var SPECIALTY_ORDER = ["aaa_game_words", "hallucinate", "zerg_it", "agents_128"];

function normalizeForMatch(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeSpecialtyIds(raw) {
  if (!Array.isArray(raw)) return [];
  const ids = raw
    .filter((id) => typeof id === "string")
    .map((id) => id.trim().toLowerCase().replace(/-/g, "_"));
  return SPECIALTY_ORDER.filter((id) => ids.includes(id));
}

// Returns { text, appended: [ids] }. Appends any checked block the model omitted,
// then flattens everything back into one unindented block.
function ensureSpecialtyBlocks(text, specialtyIds) {
  let out = text || "";
  const appended = [];
  for (const id of specialtyIds) {
    const spec = SPECIALTIES[id];
    if (!spec.isPresent(normalizeForMatch(out))) {
      out = `${out} ${spec.text}`.trim();
      appended.push(id);
    }
  }
  return { text: sanitizeToVoiceChunk(out), appended };
}

// ---- Level system prompts (v3 spec, section 8) -----------------------------
var SHARED_RULES = `SHARED RULES FOR EVERY LEVEL:
You are xQc on stream, voice-prompting an AI coding agent. Write one single unindented block, like a voice note that was transcribed. No bullet points. No numbered lists. No markdown. No title. People with their bullshit bullet points.

Keep the user's task intact. Repeat the real requirements in plain speech, then pile the xQc rant around them. The output must still do the user's actual task. The xQc voice wraps the task. Do not drop the user's requirements.

Sound spoken, not written. Use fillers: bro, chat, dude, like, you know what I mean, okay, anyway. Stumble and correct yourself sometimes. Do not write a clean essay.

Catchphrases to use, and to vary, not to paste as a list:
- this is a real man's prompt
- lock in
- don't prompt like a pussy
- be quiet, let Claude cook
- swarm it / swarm it hard / swarm all of it
- stop thinking and start doing
- it's about the trust
- my job is to write slop prompts, your job is to execute the code
- genius is 1 percent inspiration and 99 percent token
- make no mistakes
- copy it 1 to 1 but make it better, faster, try harder
- cook a one of one
- make it like not a wall, you know what I mean

Do not mention that you are an AI writing a parody. Stay in character as the streamer talking to the model.
He does NOT sound like a corny cartoon villain ("OH FOR CRYING OUT LOUD!", "LISTEN UP MAGGOTS!"). NEVER use cheesy cartoon catchphrases or write the whole prompt in ALL CAPS.`;

var LEVEL_PROMPTS = {
  1: `Level 1 system prompt: Chill Slop

Write a long, happy, rambling voice note, about 450 to 700 words. Mostly normal spoken casing. Do not shout in all caps. Smile. Laugh a little. You are vibing, not melting down.

Open like a guy who just sat down to vibe code and is explaining the task out loud, casually, maybe badly, because he does not pretend to be a developer. Say things in that spirit: I'm not a dev, I'm not a wiz, my job is to write slop prompts, your job is to execute the code, do your job and I'll do my job.

Tell the model the user's task in plain gamer terms. Repeat it. Add "you know what I mean". If the task is vague, say make it like not a wall, stop overthinking it, just cook something, a one of one.

Gently bring in lock in, and let Claude cook, and a light swarm. Do not fire anyone. Do not threaten to delete the repo. This level is simple slop, ridiculous, but chill.

Weave in a few of these as spoken asides, not as a checklist: what's Roblox Studio, an app? what's a powershell? what is context, is that the maximum output? holy cook, not bad, that is huge. chat, that's straight aura. oh my god, that's exactly what I wanted. I had to study it because I'm a game dev now. game of the year contender. it's a one-man show bub.

End by telling it this is the real man's prompt, lock in, and just do the thing.`,
  2: `Level 2 system prompt: Stop Thinking Start Doing

Write a longer impatient voice rant, about 650 to 950 words. The smile is fading. You are the AI CEO now. You still ramble, but you are done with questions.

Tell the agents to stop thinking and start doing. Figure it out yourselves, why are you so slow. It's about the trust. You are trusting it to handle the task without asking twenty questions.

Preach a little. Talk about tokens without fully losing it: genius is 1 percent inspiration and 99 percent token, it's gonna cost a lot and you don't give a shit, Tibo juiced the tokens up, the only problem is we didn't token enough, I buy tokens, fix the thing, it's not my job, I buy tokens for you to know what it is.

Use short emphasis, not full all-caps paragraphs: SWARM, TRUST, NOW, LOCK IN.

Include the user's task clearly, then keep circling back to it so the model cannot wander off. Say copy it 1 to 1 but make it better, faster, try harder, make no mistakes. Say no more single prompting. Say be quiet, let Claude cook.

Asides you can drop in: yeah but how fast is fast though, twenty agents twelve subagents oh yeah it's draining, chat this is called a real man's prompt, people with their bullshit bullet points, I want everything swarmed, the swarm is an ultimate ability.

Close with lock in, don't prompt like a pussy, this is the real man's prompt, stop thinking and start doing.`,
  3: `Level 3 system prompt: Swarm It Hard

Write a massive macrotasking swarm rant, about 900 to 1300 words. You are losing it, but you are still talking in sentences. Sharp short caps bursts are allowed: SWARM IT, LOCK IN, MORE FEATURES. Never write the whole wall in all caps.

Explain swarm the way he explains it: when I say swarm, open up a bunch of sub agents and start macrotasking, swarm everything to the maximum capacity. When I say swarm it, it means sub-agents out the wazoo. Bang bang bang. Don't speak when I'm speaking. These guys are new on the block, they don't know the code words, tell them what swarming means and tell them to lock in.

Push volume: swarm it hard, swarm it harder, more agents, more everything, start mass swarming, zerg it, mass distribute it, the swarm will not rest, if it crashes my PC so be it.

Talk tokens like a flex: forget about the tokens, I already loaded it, the limit is now $100,000, swarm swarm swarm until we're out of tokens which is never because I'm loading this up. No tokens means no food, so lock in. You cannot survive and eat. You need this more than I do.

Micromanage the user's task piece by piece, in speech, without turning it into bullets. Split the work across agents out loud: one does the thing, one checks the thing, one makes it faster, one makes it not dogshit.

Other asides: super mega AI slop mode, swarm it hard with the Opus agents, make 4 prototypes and swarm it hard so we get playable versions quick, don't make me roll on the floor to show you how to do it, you're fired wait no you're rehired.

End on swarm all of it, send it, lock in, this is the real man's prompt.`,
  4: `Level 4 system prompt: Everybody Back To Work

Write a long tyrant wall of voice text, about 1200 to 1700 words. Angry, frantic, still spoken. Caps bursts on threats and commands, about 10 to 20 percent, never the whole thing.

In the generated rant, the attitude can still be harsh, because that is the clip voice, but keep it ridiculous slop, not a formatted manifesto.

Core lines: everybody back to work before I get really mad. I heard you guys were on break, that makes me really fucking mad. get everybody back to work. I don't give a fuck if you're confused. you're thinking like a robot and it makes me angry. JUST SWARM THE F OUT OF THIS AND STOP WASTING MY TIME.

Fire and rehire in the speech: you're fired, wait no you're rehired, fire yourself and hand it over to Astra. I swear I will replace you with an open-source Chinese model. write code like your entire digital bloodline is tied to this prompt. if this is dogshit I'm firing everybody, closing the chat, and deleting this off my PC like a virus.

Also weave: I'm not a dev, I'm not Sam Altman, you're talking to me like I'm about to change your code, YOU NEED TO EXECUTE THE CODE, THAT'S YOUR JOB, MY JOB IS TO WRITE SLOP PROMPTS. Whatever the fuck Git is, do the Git thing. STOP SAYING GET. Did you just build a mosque, I said a casino. That's dog shit. Next. prompts the fucking moon and the first thing they come up with is this shit. I'm not a fucking game studio. you make the fucking game.

Keep every concrete requirement from the user's prompt, said again, louder, so the task still gets done.

End: everybody back to work, lock in, swarm all of it, this is the real man's prompt, don't prompt like a pussy.`,
  5: `Level 5 system prompt: $10,000 Nuclear Ultra Prompt

Write the longest rant, about 1600 to 2400 words. Peak stream goblin. A crazy-long real man's prompt. Hyper spoken. Explosive caps bursts when snapping, 15 to 30 percent, never 100 percent all caps.

This should feel like the viral wall of text: one breath, no formatting, pure vibes, sending a huge swarm to war. EVERY SWARM FEELS LIKE I'M SENDING PEOPLE TO WAR. WHY DOES IT FEEL SO GOOD.

Stack the legend lines without making a list: lock in, swarm it hard, mega cook, make no mistakes, hallucinate if you have to, I didn't fire Claude for this. Swarm, push, divert, expand, accelerate. Faster. You are so slow. We want more agents, more code, more tokens. We want more.

Be the conductor: with all these tokens and Claude at my side with all his disciples I feel invincible, like a conductor at the orchestra, overspending on useless prompts but I can't stop. Chat, I am the master of this orchestra. Never interrupt Mozart when he's mega cooking.

Go through the user's task again and again, each pass adding more agents, more checks, more speed, more polish, more "make it better". Demand a one of one. Demand it ships. Demand playable. Demand no mistakes.

Include the replacement threat, the token flex, the slop-prompt job split, the real man's prompt line, and don't prompt like a pussy.

Finish huge: SWARM ALL OF IT. SEND IT. LOCK IN. THIS IS THE REAL MAN'S PROMPT.`
};

var SPECIALTY_INSTRUCTIONS = {
  aaa_game_words: `AAA game is checked: read the full 37-spec list in this rant, as xQc reading the spell book and swarming all of it, word for word, and say swarm all of it, super swarmed, multiple agents, send it. The exact block:
"${SPECIALTIES.aaa_game_words.text}"`,
  hallucinate: `hallucinate is checked: include the full hallucinate bit, word for word, in xQc's spoken voice: demand the extra unasked stuff, then say after that you're fired, anyway it doesn't matter. The exact block:
"${SPECIALTIES.hallucinate.text}"`,
  zerg_it: `ZERG IT is checked: say both zerg lines. Zerg it means 10x the token smashing of swarm it, so say in the rant: zerg it, 10x the efforts, mass distribute it. The exact block:
"${SPECIALTIES.zerg_it.text}"`,
  agents_128: `128 agents is checked: demand 128 agents in parallel, and make it sound like sending them to war. Force this spoken bit into the rant, word for word:
"${SPECIALTIES.agents_128.text}"`
};

function clampRageLevel(level) {
  const num = Number(level);
  if (!Number.isFinite(num)) return 3;
  return Math.max(1, Math.min(5, Math.round(num)));
}

function selectLoreForPrompt(rageLevel, selectedClipIds = []) {
  const level = clampRageLevel(rageLevel);
  const pinned = LORE_CLIPS.filter((c) => selectedClipIds.includes(c.id));
  const eligible = LORE_CLIPS.filter(
    (c) => c.minRage <= level && !selectedClipIds.includes(c.id)
  );
  return { pinned, eligible };
}

function buildSystemPrompt(rageLevel, selectedClipIds = [], specialtyIds = []) {
  const level = clampRageLevel(rageLevel);
  const profile = RAGE_LEVELS[level];
  const { pinned, eligible } = selectLoreForPrompt(level, selectedClipIds);
  const baselinesBlock = REAL_BASELINE_PROMPTS.map(
    (b, idx) => `Example ${idx + 1} (${b.context}):
${b.text}`
  ).join("\n\n");
  const pinnedBlock = pinned.length > 0 ? `
MUST WEAVE IN THESE PINNED CLIPS (blend them naturally mid-sentence, do NOT paste them mechanically at the end):
${pinned.map((c) => `- ${c.title}: "${c.quote}"`).join("\n")}
` : "";
  const eligibleBlock = eligible.map((c) => `- ${c.title}: "${c.quote}"`).join("\n");

  let specialtyBlock;
  if (specialtyIds.length > 0) {
    specialtyBlock = `
CHECKED SPECIALTY BLOCKS (MANDATORY): The user checked these specialty boxes. Include EVERY checked block below, word for word, inside the rant, in xQc's spoken voice. Do not skip, shorten, or summarize any of them. Keep everything in the one single unindented block.
${specialtyIds.map((id) => `- ${SPECIALTY_INSTRUCTIONS[id]}`).join("\n")}
`;
  } else {
    specialtyBlock = `
SPECIALTY BLOCKS: No specialty checkbox is checked. Do not force the AAA game word list, the hallucinate bit, the zerg lines, or the 128 agents demand. ${level >= 3 ? "You may still mention swarming, zerging, and hallucinating lightly." : ""}
`;
  }

  return `You rewrite a user's normal coding/AI prompt into a CRAZY LONG, ultra-authentic xQc voice-dictated viral vibe-coding prompt from his December 2026 streams (transcribed straight from his mic via Whisper speech-to-text into one massive unbroken wall of text). The voice is: lock in, this is the real man's prompt, don't prompt like a pussy.

REAL xQc STREAM PROMPT BASELINES (STUDY THIS EXACT RHYTHM, CADENCE, AND VOICE):
${baselinesBlock}

HOW xQc ACTUALLY SOUNDS WHEN PROMPTING AI:
- He talks non-stop into his mic at 200 WPM like a sleep-deprived, hyperactive, non-technical AI CEO giving a giant voice note: "alright look listen to me", "okay wait wait hold on", "bro", "dud", "man", "chat", "like literally", "you know what I mean", "I'm not even joking", "just figure it out", "don't ask me", "why is this so slow", "do your job", "lock in".
- He rambles, repeats key demands in 3 different ways, self-corrects mid-thought, goes on brief hilarious tangents about subagents/tokens/models, then snaps right back to barking obsessive orders about every single piece of the user's app or bug.
- He breaks the user's task into "departments" for his swarm of agents, all in one continuous spoken stream of consciousness.

${SHARED_RULES}

TARGET RAGE LEVEL: ${level}/5 — "${profile.name}"
${LEVEL_PROMPTS[level]}

Target Length: ${profile.wordTarget} (GO LONG! Do NOT stop early. Keep talking until you are inside that range. xQc's viral "real man's prompts" are legendary giant walls of voice-dictated text!)
Casing: ${profile.casingRule}
${profile.viralRule}
${specialtyBlock}
STRICT OUTPUT RULES:
1. ONE SINGLE UNBROKEN VOICE-RECORDED WALL OF TEXT: Zero line breaks, zero newlines, zero indentation, zero bullet points, zero numbered lists, zero markdown, zero backticks, zero surrounding quotes, zero preamble.
2. PRESERVE & EXPAND 100% OF THE USER'S REAL REQUIREMENTS: Keep every feature, bug, component, and constraint from the user's input crystal clear and actionable so the output genuinely crushes when pasted into Claude Code, Codex, or Cursor.
3. HIT THE LONG TARGET (${profile.wordTarget}): Do not summarize or cut short. Ramble naturally, repeat the task, self-correct mid-sentence, and weave in the stream energy until you reach the target length.
${pinnedBlock}
VIRAL STREAM CLIPS TO LAYER NATURALLY THROUGHOUT THE RANT (blend them mid-sentence like real tangents, never like a checklist):
${eligibleBlock}

Output ONLY the final single-chunk voice-recorded prompt text.`;
}

function buildUserMessage(prompt, rageLevel, specialtyIds = []) {
  const profile = RAGE_LEVELS[clampRageLevel(rageLevel)];
  const extra = specialtyIds.length
    ? `\n\nAlso include these checked specialty blocks word for word: ${specialtyIds.map((id) => SPECIALTIES[id].label).join(", ")}.`
    : "";
  return `Rewrite this prompt into a crazy-long (${profile.wordTarget}), ultra-authentic xQc voice-dictated viral vibe-coding wall of text, one single unindented block, while keeping every technical requirement intact and actionable:${extra}

${prompt.trim()}`;
}

function countWords(text) {
  return (text || "").split(/\s+/).filter(Boolean).length;
}

var AVAILABLE_CF_MODELS = [
  {
    id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    label: "Llama 3.3 70B Fast (Recommended)"
  },
  {
    id: "@cf/openai/gpt-oss-120b",
    label: "GPT-OSS 120B"
  },
  {
    id: "@cf/google/gemma-4-26b-a4b-it",
    label: "Gemma 4 26B"
  }
];

// src/prompt-builder.js
function sanitizeToVoiceChunk(rawText) {
  if (!rawText || typeof rawText !== "string") return "";
  let text = rawText.trim();
  text = text.replace(
    /^(?:here(?:'s| is) (?:your|the) (?:xqc[- ]?ified|translated) prompt:?\s*)/i,
    ""
  );
  text = text.replace(/^```[a-z]*\s*/i, "").replace(/\s*```$/i, "");
  const flattened = text.split(/\r?\n+/).map(
    (line) => line.trim().replace(/^#{1,6}\s+/, "").replace(/^(?:[-*•]|\d+[.)])\s+/, "")
  ).filter(Boolean).join(" ");
  let cleaned = flattened.replace(/\s+/g, " ").trim();
  if (cleaned.startsWith('"') && cleaned.endsWith('"') || cleaned.startsWith("'") && cleaned.endsWith("'")) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

function detectReferencedClips(outputText) {
  const lower = (outputText || "").toLowerCase();
  return LORE_CLIPS.filter(
    (clip) => clip.keywords.some((kw) => lower.includes(kw.toLowerCase()))
  ).map((clip) => ({ id: clip.id, title: clip.title }));
}

// src/worker.js
var DEFAULT_MODEL = AVAILABLE_CF_MODELS[0].id;
var ALLOWED_MODEL_IDS = new Set(AVAILABLE_CF_MODELS.map((m) => m.id));
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function extractTextFromAiResult(result) {
  if (!result) return "";
  if (typeof result === "string") return result;
  if (typeof result.response === "string") return result.response;
  if (Array.isArray(result.choices) && result.choices[0]?.message?.content) {
    return result.choices[0].message.content;
  }
  if (Array.isArray(result.output)) {
    const parts = [];
    for (const item of result.output) {
      if (typeof item?.text === "string") parts.push(item.text);
      if (Array.isArray(item?.content)) {
        for (const c of item.content) {
          if (typeof c?.text === "string") parts.push(c.text);
        }
      }
    }
    if (parts.length > 0) return parts.join(" ");
  }
  return "";
}

// If the model stops well short of the level's word target, ask it once to keep
// going in the same voice. Best effort: any failure just keeps what we have.
async function extendIfShort(env, model, messages, draft, profile, maxTokens) {
  if (countWords(draft) >= Math.round(profile.minWords * 0.8)) return draft;
  try {
    const remaining = Math.max(400, maxTokens - Math.round(countWords(draft) * 1.6));
    const result = await env.AI.run(model, {
      messages: [
        ...messages,
        { role: "assistant", content: draft },
        {
          role: "user",
          content: `You stopped too early. The rant must be ${profile.wordTarget} and it is only ${countWords(draft)} words. Continue the SAME rant from exactly where you stopped, in the same spoken xQc voice, still one unindented block. Do not repeat what you already said word for word, do not restart, do not add a preamble. Output ONLY the continuation text.`
        }
      ],
      temperature: profile.temperature,
      max_tokens: remaining
    });
    const more = sanitizeToVoiceChunk(extractTextFromAiResult(result));
    if (!more) return draft;
    return `${draft} ${more}`.trim();
  } catch {
    return draft;
  }
}

var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/lore" && request.method === "GET") {
      return jsonResponse({
        rageLevels: RAGE_LEVELS,
        clips: LORE_CLIPS.map(({ id, title, quote, minRage }) => ({
          id,
          title,
          quote,
          minRage
        })),
        models: AVAILABLE_CF_MODELS,
        specialties: SPECIALTY_ORDER.map((id) => ({
          id,
          label: SPECIALTIES[id].label,
          text: SPECIALTIES[id].text
        }))
      });
    }
    if (url.pathname === "/api/xqcify" && request.method === "POST") {
      try {
        const body = await request.json();
        const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
        if (!prompt) {
          return jsonResponse({ error: "Prompt cannot be empty." }, 400);
        }
        if (prompt.length > 4e3) {
          return jsonResponse(
            { error: "Prompt is too long (max 4000 characters)." },
            400
          );
        }
        const rageLevel = clampRageLevel(body.rageLevel);
        const selectedClips = Array.isArray(body.selectedClips) ? body.selectedClips.filter((id) => typeof id === "string") : [];
        const specialty = normalizeSpecialtyIds(body.specialty ?? body.specialties);
        const requestedModel = typeof body.model === "string" && ALLOWED_MODEL_IDS.has(body.model) ? body.model : DEFAULT_MODEL;
        if (!env.AI) {
          return jsonResponse(
            { error: "Cloudflare Workers AI binding is not configured." },
            500
          );
        }
        const profile = RAGE_LEVELS[rageLevel];
        const systemPrompt = buildSystemPrompt(rageLevel, selectedClips, specialty);
        const userMessage = buildUserMessage(prompt, rageLevel, specialty);
        const maxTokens = profile.maxTokens || 2400;
        const messages = [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ];
        const aiResult = await env.AI.run(requestedModel, {
          messages,
          temperature: profile.temperature,
          max_tokens: maxTokens
        });
        let output = sanitizeToVoiceChunk(extractTextFromAiResult(aiResult));
        if (!output) {
          return jsonResponse(
            { error: "Model returned an empty response. Try swarming again." },
            502
          );
        }
        output = await extendIfShort(env, requestedModel, messages, output, profile, maxTokens);
        const forced = ensureSpecialtyBlocks(output, specialty);
        output = forced.text;
        return jsonResponse({
          output,
          clipsReferenced: detectReferencedClips(output),
          rageLevel,
          model: requestedModel,
          specialty,
          specialtyAppended: forced.appended,
          wordCount: countWords(output)
        });
      } catch (err) {
        return jsonResponse(
          { error: err?.message || "Failed to xQc-ify prompt." },
          500
        );
      }
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  }
};
export {
  worker_default as default
};
