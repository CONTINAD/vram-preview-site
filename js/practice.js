// The stand-in for the engine in the practice copy (npm run build:preview). It answers the same addresses as server.js, in
// this browser only. It is never part of site/: tools/preview.test.mjs checks that.
(() => {
  const CFG = {"minHold":100000,"roundMin":5,"giftDays":3,"boughtDays":90,"keysMax":5,"keyIdleMin":20,"solUsd":150,"perks":[{"weight":1,"keepDays":7,"spaceGB":1,"discount":0,"priority":false},{"weight":1.1,"keepDays":10,"spaceGB":2,"discount":0.1,"priority":false},{"weight":1.25,"keepDays":14,"spaceGB":5,"discount":0.2,"priority":true},{"weight":1.5,"keepDays":30,"spaceGB":10,"discount":0.3,"priority":true}],"noTier":{"weight":0,"keepDays":0,"spaceGB":0.5,"discount":0,"priority":false},"usdPerHour":[0.8,1.6,4.8,9.6],"burnShare":[0.5,0.4444444444444444,0.375,0.2857142857142857],"cards":[{"name":"Mid-range","vram":"24 GB","factor":1,"gpus":1,"min":100000,"ready":"about 3-7 minutes","startMin":35,"leastMin":20,"ctx":16384,"perks":{"weight":1,"keepDays":7,"spaceGB":1,"discount":0,"priority":false},"ssh":false,"models":[{"id":"qwen3.8:27b","name":"Qwen3.8 27B","note":"Good at everyday questions and code. Qwen, Aug 2026","size":"17.7 GB","own":true},{"id":"gpt-oss:20b","name":"gpt-oss 20B","note":"The quickest one here. By OpenAI","size":"13.8 GB","own":true}]},{"name":"Workstation","vram":"48 GB","factor":2,"gpus":1,"min":1000000,"ready":"about 4-9 minutes","startMin":38,"leastMin":20,"ctx":32768,"perks":{"weight":1.1,"keepDays":10,"spaceGB":2,"discount":0.1,"priority":false},"ssh":false,"models":[{"id":"qwen4:35b-a3b","name":"Qwen4 35B","note":"Fast and sharp at most things. Qwen's newest, Dec 2026","size":"37 GB","own":true},{"id":"qwen3.8:27b-q8_0","name":"Qwen3.8 27B · 8-bit","note":"The 27B in a bigger, more exact version","size":"30 GB","own":true},{"id":"qwen3.8:27b","name":"Qwen3.8 27B","note":"Good at everyday questions and code. Qwen, Aug 2026","size":"17.7 GB","own":false},{"id":"gpt-oss:20b","name":"gpt-oss 20B","note":"The quickest one here. By OpenAI","size":"13.8 GB","own":false}]},{"name":"Datacenter","vram":"80 GB","factor":6,"gpus":1,"min":5000000,"ready":"about 6-15 minutes","startMin":48,"leastMin":20,"ctx":65536,"perks":{"weight":1.25,"keepDays":14,"spaceGB":5,"discount":0.2,"priority":true},"ssh":false,"models":[{"id":"gpt-oss:120b","name":"gpt-oss 120B","note":"For hard questions that need thinking through. By OpenAI","size":"65 GB","own":true},{"id":"qwen4:35b-a3b","name":"Qwen4 35B","note":"Fast and sharp at most things. Qwen's newest, Dec 2026","size":"37 GB","own":false},{"id":"qwen3.8:27b-q8_0","name":"Qwen3.8 27B · 8-bit","note":"The 27B in a bigger, more exact version","size":"30 GB","own":false},{"id":"qwen3.8:27b","name":"Qwen3.8 27B","note":"Good at everyday questions and code. Qwen, Aug 2026","size":"17.7 GB","own":false},{"id":"gpt-oss:20b","name":"gpt-oss 20B","note":"The quickest one here. By OpenAI","size":"13.8 GB","own":false}]},{"name":"Cluster","vram":"2 x 80 GB","factor":12,"gpus":2,"min":20000000,"ready":"about 12-35 minutes","startMin":70,"leastMin":20,"ctx":65536,"perks":{"weight":1.5,"keepDays":30,"spaceGB":10,"discount":0.3,"priority":true},"ssh":false,"models":[{"id":"qwen4:35b-a3b-bf16","name":"Qwen4 35B · full precision","note":"Qwen4 with nothing rounded off","size":"114 GB","own":true},{"id":"ornith-1.5:122b","name":"Ornith 1.5 122B","note":"Top coding scores of any model that fits (maker-reported)","size":"77 GB","own":true},{"id":"nemotron-3.5-super:120b","name":"Nemotron 3.5 Super 120B","note":"NVIDIA's 120B. Reads images too","size":"90 GB","own":true},{"id":"gpt-oss:120b","name":"gpt-oss 120B","note":"For hard questions that need thinking through. By OpenAI","size":"65 GB","own":false},{"id":"qwen4:35b-a3b","name":"Qwen4 35B","note":"Fast and sharp at most things. Qwen's newest, Dec 2026","size":"37 GB","own":false},{"id":"qwen3.8:27b-q8_0","name":"Qwen3.8 27B · 8-bit","note":"The 27B in a bigger, more exact version","size":"30 GB","own":false},{"id":"qwen3.8:27b","name":"Qwen3.8 27B","note":"Good at everyday questions and code. Qwen, Aug 2026","size":"17.7 GB","own":false},{"id":"gpt-oss:20b","name":"gpt-oss 20B","note":"The quickest one here. By OpenAI","size":"13.8 GB","own":false}]}]}, QA = [{ ask: "Plan a token launch week, hour by hour", title: "Token launch on a Thursday", match: /launch.*(week|plan|hour)|plan.*launch/i, text: "Launch on **Thursday at 17:00 UTC**. Europe is off work and the US is awake. Everything before that is there so that hour stays boring.\n\n| When | What | Done when |\n|---|---|---|\n| Mon 10:00 | Site up, wallet sign-in tried on two phones | A friend gets in without asking you anything |\n| Mon 16:00 | First post: the problem, no ticker | People reply with their version of it |\n| Tue 10:00 | Record the product working, 30 seconds, one take | You'd watch it to the end |\n| Tue 18:00 | Post the clip | The best question goes on your list |\n| Wed 10:00 | Answer that question in public | It's pinned |\n| Wed 15:00 | Full dry run with a second wallet | You wrote down every click |\n| Wed 20:00 | Ticker and time, one post | Nothing else today |\n| Thu 16:00 | Check fees, site and logs once more | You close the laptop for 30 minutes |\n| **Thu 17:00** | **Launch. Contract on the site first, then the post** | Both show the same address |\n| Thu 17:10 | Pin the contract, answer everybody | First 60 minutes, no scheduled posts |\n| Thu 20:00 | First receipt in public | The link works |\n| Fri 12:00 | What broke, and what you fixed | Posted, even if it's small |\n\nTwo things go wrong most often:\n\n1. **A fake contract.** Post yours in one place first and link to it everywhere else.\n2. **Going quiet after the first hour.** Keep Thursday evening free. That's when people decide if somebody is home.\n\nTell me what the coin does and I'll write the Monday post." },
{ ask: "Here's a CSV, find what's odd in it", title: "Odd rows in September sales", match: /csv|odd|spreadsheet|sales/i, file: "september-sales.csv", steps: [{"code":"import pandas as pd\n\ndf = pd.read_csv(\"september-sales.csv\")\nprint(len(df), \"rows,\", df.date.nunique(), \"different days\")\nprint(\"\\nsame day twice:\")\nprint(df[df.duplicated(keep=False)].to_string(index=False))\n\ndf = df.drop_duplicates()\ndf[\"per_order\"] = (df.sales / df.orders).round(2)\nusual = df.per_order[df.orders > 0].median()\nprint(\"\\nusual sale per order:\", usual)\nodd = df[(df.orders == 0) | (df.per_order > usual * 2) | (df.per_order \u003c usual / 2)]\nprint(odd.to_string(index=False))\n\nfixed = df.copy()\nfixed.loc[fixed.per_order.between(usual * 5, usual * 15), \"sales\"] /= 10\nprint(\"\\nmonth as it stands:\", round(pd.read_csv(\"september-sales.csv\").sales.sum(), 2))\nprint(\"month with the two fixes:\", round(fixed.sales.sum(), 2))\n","out":"31 rows, 30 different days\n\nsame day twice:\n      date  orders  sales  refunds\n2026-09-17      43 390.19        0\n2026-09-17      43 390.19        0\n\nusual sale per order: 9.07\n      date  orders   sales  refunds  per_order\n2026-09-12      65 5717.10        1      87.96\n2026-09-21       0  459.18        0        inf\n\nmonth as it stands: 18722.76\nmonth with the two fixes: 13187.18\n","secs":1.4}], text: "Three rows don't fit.\n\n| Day | What's odd | Likely reason |\n|---|---|---|\n| Sep 12 | $5,717.10 from 65 orders, $87.96 each. The rest sit near $9 | The decimal point slipped. $571.71 fits |\n| Sep 17 | In there twice, same numbers | The export ran twice that day |\n| Sep 21 | $459.18 of sales and 0 orders | The orders didn't get counted, the money did |\n\n**It matters for the total.** As it stands the month adds up to $18,722.76. Fix the first two and it's **$13,187.18**.\n\nI didn't touch Sep 21. The sales look like a normal day, so check the order count in your till before you change it." },
{ ask: "Write a Python script that backtests a moving average", title: "Moving average backtest", match: /backtest|moving average|average cross/i, steps: [{"code":"import numpy as np\n\nrng = np.random.default_rng(7)                      # same made-up prices every run\nprice = 100 * np.exp(np.cumsum(rng.normal(0.0003, 0.02, 730)))\n\ndef run(fast, slow, fee=0.003):\n    ma = lambda n: np.convolve(price, np.ones(n) / n, \"valid\")[-(730 - slow):]\n    hold = (ma(fast) > ma(slow)).astype(int)        # 1 = in, decided on yesterday's close\n    day = np.diff(price[-(730 - slow):]) / price[-(730 - slow):-1]\n    trades = np.abs(np.diff(hold, prepend=0))[:-1]\n    grow = np.cumprod(1 + hold[:-1] * day - trades * fee)\n    worst = (grow / np.maximum.accumulate(grow) - 1).min()\n    return grow[-1] - 1, worst, int(trades.sum())\n\nfor fast, slow in [(5, 20), (10, 50), (20, 100)]:\n    r, worst, n = run(fast, slow)\n    print(f\"{fast:>2} / {slow:\u003c3}  return {r:+7.1%}   worst drop {worst:6.1%}   trades {n}\")\nhold = price[-1] / price[100] - 1\nprint(f\"just holding return {hold:+7.1%}\")\n","out":" 5 / 20   return  -37.9%   worst drop -43.9%   trades 44\n10 / 50   return  -42.8%   worst drop -48.8%   trades 23\n20 / 100  return   -0.8%   worst drop -18.5%   trades 5\njust holding return  -61.4%\n","secs":2.1}], text: "Here it is, and I ran it on your card. The prices are made up (730 days, fixed seed), so you can check the script before you point it at a real chart.\n\n| Averages | Return | Worst drop | Trades |\n|---|---|---|---|\n| 5 / 20 days | -37.9% | -43.9% | 44 |\n| 10 / 50 days | -42.8% | -48.8% | 23 |\n| 20 / 100 days | **-0.8%** | -18.5% | 5 |\n| Just holding | -61.4% | | |\n\nThe slow pair looks best here because the price mostly fell and it stayed out. That says little about a coin that goes up.\n\n- It decides on yesterday's close, so it never sees the future.\n- Every trade costs 0.3%. At 44 trades that eats about 12%.\n- Before you trust a pair, try it on prices it wasn't picked on.\n\nDrop a CSV with a date and a close in the chat and I'll run it on that." },
{ ask: "How much GPU time do $250K a day of trades pay for?", title: "GPU time from $250K of trades", match: /250k|gpu time|creator fee|how much.*(fee|volume)/i, steps: [{"code":"volume, fee = 250_000, 0.003          # a day of trading, and a 0.30% creator fee\nday = volume * fee\nprint(f\"creator fees a day:   ${day:,.0f}\")\nspend = day * 0.90                    # nine tenths goes to GPU time\nfor name, price in [(\"24 GB\", 0.40), (\"48 GB\", 0.80), (\"80 GB\", 2.40)]:\n    h = spend / price\n    print(f\"{name:>6} card at ${price:.2f}: {h:6,.0f} hours a day, about {h / 24:,.0f} running non-stop\")\n","out":"creator fees a day:   $750\n 24 GB card at $0.40:  1,688 hours a day, about 70 running non-stop\n 48 GB card at $0.80:    844 hours a day, about 35 running non-stop\n 80 GB card at $2.40:    281 hours a day, about 12 running non-stop\n","secs":0.3}], text: "About **$750 a day** in creator fees, at a 0.30% fee. Nine tenths of that goes to GPU time:\n\n| Card | An hour costs | Hours a day | Running non-stop |\n|---|---|---|---|\n| 24 GB | $0.40 | 1,688 | about 70 |\n| 48 GB | $0.80 | 844 | about 35 |\n| 80 GB | $2.40 | 281 | about 12 |\n\nTwo things move this a lot. Volume drops fast after the first day, and cloud prices change by the hour. Take a tenth of the volume and you still get about 169 hours on the small card." },
{ ask: "Write a launch post that doesn't sound like everybody else's", title: "Launch post, three ways", match: /post|tweet|announce/i, text: "Three, from calm to blunt. Swap in your own detail where it says so.\n\n**1. Show the thing**\n> I got tired of paying for AI by the month, so I made a coin that pays for the machine instead. Hold it, press start, talk to your own model. 40 second clip below, no cuts.\n\n**2. Tell on yourself**\n> Took me [three weeks] and one very stupid bug in the payout code. It works now. Here's the contract, here's the first receipt, and here's the bug if you want to laugh.\n\n**3. Just the facts**\n> A 24 GB card. An open model. Your chats stay yours. Paid for by trading fees, not by you.\n\nWhat they have in common: one real detail, no promise about the price, and something you can click to check. I'd go with the second one. People trust a person who shows the mistake." },
{ ask: "Explain a bonding curve like I'm new to this", title: "Bonding curves, simply", match: /bonding|curve/i, text: "It's a shop with one rule: **every sale makes the next one a little dearer.**\n\nThere's no seller on the other side. The curve holds the tokens, takes your SOL and works out the price from how much SOL is already inside.\n\n1. You buy. SOL goes in, tokens come out, the price goes up.\n2. Somebody sells. Tokens go back, SOL comes out, the price goes down.\n3. When enough SOL is in, the curve closes and trading moves to a normal pool.\n\nThree things follow from that:\n\n- **Early is cheap, and it's also when one big sale hurts most.** There isn't much SOL in it yet.\n- **Your own buy moves the price.** A big buy pays more for its last token than for its first.\n- **Nobody can take the SOL out of the curve except by selling into it.**\n\nWant me to draw the price for a few buys in a row? I can run the numbers." },
{ ask: "Write an email to a gym that never answers its missed calls", title: "Email to a gym about missed calls", match: /email|gym|missed call/i, text: "**Subject: I called at 6:40 pm and nobody picked up**\n\n> Hi [name],\n>\n> I called [gym] yesterday at 6:40 pm to ask about a trial. It rang out. I'd guess I wasn't the only one, since that's when people leave work.\n>\n> I set up a text that goes out by itself when a call is missed: \"Sorry we missed you, are you asking about a trial?\" It books them in while they still feel like it.\n>\n> Want to see it on your number for a week? If it doesn't book anybody, delete it.\n>\n> [your name]\n\nWhy it should work: the first line is something that really happened, so call them first. It asks for a week, not a meeting. And it fits on a phone without scrolling.\n\nIf nobody answers in three days, send one line: \"Called again at 6:30, same thing.\" Nothing after that." }], CSV = "date,orders,sales,refunds\n2026-09-01,41,366.28,2\n2026-09-02,46,419.83,0\n2026-09-03,36,310.38,1\n2026-09-04,43,407.66,0\n2026-09-05,65,596.20,0\n2026-09-06,66,624.21,0\n2026-09-07,42,371.11,0\n2026-09-08,42,398.18,0\n2026-09-09,39,348.69,2\n2026-09-10,45,391.29,1\n2026-09-11,44,410.91,1\n2026-09-12,65,5717.10,1\n2026-09-13,66,574.09,1\n2026-09-14,43,370.14,0\n2026-09-15,43,409.91,1\n2026-09-16,40,362.21,1\n2026-09-17,43,390.19,0\n2026-09-17,43,390.19,0\n2026-09-18,41,366.36,0\n2026-09-19,60,519.06,2\n2026-09-20,66,605.27,2\n2026-09-21,0,459.18,0\n2026-09-22,40,346.92,0\n2026-09-23,48,427.39,0\n2026-09-24,47,442.82,0\n2026-09-25,40,383.79,0\n2026-09-26,59,553.36,0\n2026-09-27,65,567.73,0\n2026-09-28,43,391.51,0\n2026-09-29,45,421.52,0\n2026-09-30,44,379.28,0\n";
  // What a chat is called in the list. First a name cut from the question itself, then, once there is an answer,
// a shorter one from the model on the holder's own card. The question never goes anywhere else for this.
const MAX = 48;
const LEAD = /^(?:(?:hi|hey|hello|ok|okay|so|please|pls|thanks)\b[\s,.!]*|(?:(?:can|could|would|will) you|i (?:want|need|would like) you to|i'?d like you to|help me(?: to)?|(?:write|make|give|show|tell) me|let'?s|i (?:want|need)(?: to)?|here(?:'s| is| are))\s+(?:please\s+)?)+/i;
// a name that ends on one of these reads as cut off
const DANGLING = /[\s,;:]+(?:a|an|the|of|to|in|on|for|and|or|with|that|which|from|by|at|as|is|are|was|if|my|your|its|this|it|i|what|how)$/i;

/** Cut to at most n letters, at the end of a word. */
function cut(t, n = MAX) {
  t = t.replace(/[\s.,;:!?-]+$/, "");
  if (t.length <= n) return t;
  const s = t.slice(0, n + 1), i = s.lastIndexOf(" ");
  let out = i > n * 0.4 ? s.slice(0, i) : t.slice(0, n);
  out = out.replace(/[\s.,;:!?-]+$/, "");
  while (DANGLING.test(out)) out = out.replace(DANGLING, "");
  return out;
}
/** A name from the question alone. */
function titleFrom(message) {
  const flat = message.replace(/```[\s\S]*?(```|$)/g, " ").replace(/https?:\/\/(?:www\.)?([^\s/]+)\S*/g, "$1").replace(/[*_#`>]+/g, "").replace(/\s+/g, " ").trim();
  if (!flat) return "A piece of code";
  let bare = flat.replace(LEAD, "");
  if (bare !== flat) bare = bare.replace(/^(?:an?|the|some)\s+/i, ""); // "write me a script" is about the script
  const s = bare.length >= 3 ? bare : flat;
  // the first sentence, unless it's only a word or two of clearing the throat
  const first = s.match(/^.{12,}?[.!?](?=\s|$)/)?.[0] || s;
  const t = cut(first);
  return t ? t[0].toUpperCase() + t.slice(1) : "New chat";
}

  const KEY = "vram.practice", H = 3600, DAY = 86400e3, HOST = "practice-copy.example";
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const hex = (n) => [...crypto.getRandomValues(new Uint8Array(Math.ceil(n / 2)))].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, n);
  const sum = (l, f) => l.reduce((a, x) => a + f(x), 0);
  const err = (status, error, extra = {}) => Object.assign(new Error(error), { status, extra });

  /* ---------------- what this browser remembers ---------------- */
  let st = null;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch { /* starts fresh */ }
  let over = false; // after Start over, a request still on its way must not write the old copy back
  const save = () => { if (over) return; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { throw err(400, "This browser has no room left. Press Start over at the top."); } };
  const base = () => ({ v: 1, signed: true, seq: 100, last: Date.now(), acc: 40, chats: [], files: [], keys: [], gifts: [], taken: [], shares: {}, topups: [], machine: null, snap: null });
  const answered = (i) => { const a = QA[i]; return [{ role: "user", content: a.ask }, ...(a.steps || []).map((s) => ({ role: "tool", name: "run_python", content: s.out, code: s.code })), { role: "assistant", content: a.text }]; };
  // somebody who holds 2,000,000 $VRAM, the same example as on the front page
  const owner = () => { const t = Date.now(), s = base();
    s.held = 2e6; s.wallet = "PracticeWaLLetNothingHereLsReaL"; s.grants = [{ s: 5.5 * H, exp: t + 6.2 * DAY, kind: "hour" }, { s: 5 * H, exp: t + 8.4 * DAY, kind: "hour" }];
    s.chats = [{ id: 12, title: QA[3].title, at: t - 5 * H * 1e3, model: "qwen4:35b-a3b", messages: answered(3) }, { id: 11, title: QA[4].title, at: t - 26 * H * 1e3, model: "qwen4:35b-a3b", messages: answered(4) }];
    s.files = [{ id: 23, name: "september-sales.csv", size: CSV.length, at: t - 4 * H * 1e3, kind: "file", text: CSV }, { id: 22, kind: "picture", at: t - 6 * H * 1e3, ...picture(SCENES[0], "wide", {}) }, { id: 21, kind: "picture", at: t - 27 * H * 1e3, ...picture(SCENES[1], "square", {}) }];
    return s; };
  // somebody new who only opened a link
  const friend = () => ({ ...base(), held: 0, wallet: "FriendWaLLetNothingHereLsReaL", grants: [] });
  // chat.html#ca1101ffffffff000001 and gift/90.html#61f7005a00000000 followed by 24 zeros, see tools/build-preview.mjs

  /* ---------------- time and charge ---------------- */
  const tierOf = (held) => CFG.cards.reduce((t, c, i) => (held >= c.min ? i : t), -1);
  const factor = () => CFG.cards[st.machine.card].factor;
  const on = () => !!st.machine && st.machine.status !== "ended";
  const left = () => sum(st.grants, (g) => g.s);
  const least = () => st.machine.startedAt + CFG.cards[st.machine.card].leastMin * 60e3; // what a start costs, so a stop pays up to here
  const end = (why) => { const m = st.machine; if (why !== "charge ran out") spend(Math.max(0, (least() - Date.now()) / 1000) * factor()); m.status = "ended"; m.endReason = why; m.endedAt = Date.now(); if (m.ran) st.snap = { files: 4, at: Date.now() }; };
  function spend(sec) {
    for (const g of st.grants.sort((a, b) => a.exp - b.exp)) { const take = Math.min(g.s, sec); g.s -= take; sec -= take; if (sec <= 0) break; }
    st.grants = st.grants.filter((g) => g.s > .5); return sec <= 0;
  }
  function advance(sec) { // in pieces of five minutes, the way the engine splits
    while (sec > 0) {
      const d = Math.min(sec, 300 - st.acc); sec -= d; st.acc += d;
      if (on() && !st.machine.stopping && !spend(d * factor())) end("charge ran out");
      if (st.acc >= 299.9) { st.acc = 0; if (st.held) { const g = st.grants.find((x) => x.kind === "round"); if (g) { g.s += 170; g.exp = Date.now() + 10 * DAY; } else st.grants.push({ s: 170, exp: Date.now() + 10 * DAY, kind: "round" }); } }
    }
    const t = Date.now();
    st.grants = st.grants.filter((g) => g.exp > t);
    for (const g of st.gifts) if (g.state === "open" && g.until <= t) { g.state = "expired"; g.doneAt = t; if (g.exp > t) st.grants.push({ s: g.seconds, exp: g.exp, kind: "hour" }); }
    if (on() && st.machine.ran && st.machine.idleMin && t - st.machine.quietAt > st.machine.idleMin * 60e3) end("nobody was using it (quiet)");
  }
  function tick() {
    const t = Date.now(); advance(Math.min(60, Math.max(0, (t - st.last) / 1000))); st.last = t;
    const m = st.machine; if (on()) { const s = (t - m.bootAt) / 1000; m.status = s < 2.5 ? "starting" : s < 12 ? "booting" : "running"; if (m.status === "running" && !m.ran) { m.ran = true; m.quietAt = t; } if (m.stopping && s >= 5) end("stopped by owner"); m.boot = s < 5 ? "booting" : s < 8 ? "pulling" : s < 12 ? "loading" : "ready"; }
    save();
  }
  function skip() { // an hour passes: every time we keep moves back by one
    const back = (o) => { for (const k in o) if (["at", "exp", "until", "doneAt", "startedAt", "endedAt", "quietAt", "lastUsed", "createdAt"].includes(k) && typeof o[k] === "number") o[k] -= H * 1e3; else if (o[k] && typeof o[k] === "object") back(o[k]); };
    tick(); back(st); advance(H); save(); dispatchEvent(new Event("practice"));
  }

  /* ---------------- pictures: only from the art the site already has ---------------- */
  const SCENES = [
    { id: 0, prompt: "A white graphics card floating over glass hills, morning light", re: /hill|morning|float|graphics card/i, art: "art/cards/card-1-front.webp", w: .74, y: .47 },
    { id: 1, prompt: "A white coin with a V on it, soft blue light", re: /coin|token/i, art: "art/token.webp", w: .5, y: .5 },
    { id: 2, prompt: "Two graphics cards joined by a metal bridge, black background", re: /two|pair|bridge/i, art: "art/cards/card-3.webp", w: .84, y: .5, dark: true },
    { id: 3, prompt: "Close-up of the fan on a white graphics card", re: /fan|close-?up/i, art: "art/cards/card-0.webp", w: 2.1, y: .56, x: .82 },
  ];
  const SIZE = { square: [1024, 1024], wide: [1248, 832], tall: [832, 1248] };
  const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const picture = (s, shape, look, prompt = s.prompt) => ({ prompt, shape, scene: s.id, look, seed: Math.floor(Math.random() * 2 ** 31), w: SIZE[shape][0], h: SIZE[shape][1], name: `${prompt.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40).replace(/-$/, "")}.png`, size: 0 });
  async function draw(p, scale = 1) {
    const s = SCENES[p.scene], dark = p.look.dark ?? !!s.dark, W = Math.round(p.w * scale), Hh = Math.round(p.h * scale), cv = document.createElement("canvas"), c = cv.getContext("2d"); cv.width = W; cv.height = Hh;
    const [bg, a] = await Promise.all([img("art/field.webp"), img(s.art)]);
    if (dark) { c.fillStyle = "#0B0B0C"; c.fillRect(0, 0, W, Hh); }
    else { const k = Math.max(W / bg.width, Hh / bg.height) * (s.id === 0 ? 1 : 1.6), bw = bg.width * k, bh = bg.height * k; c.drawImage(bg, (W - bw) * (s.id === 0 ? .42 : .1), s.id === 0 ? Hh - bh : 0, bw, bh); }
    const side = Math.min(W, Hh * 1.25), aw = side * s.w * (p.look.zoom || 1), ah = aw * a.height / a.width;
    c.save(); c.translate(W * (p.look.flip ? 1 - (s.x || .5) : s.x || .5), Hh * s.y); if (p.look.flip) c.scale(-1, 1);
    if (!dark) { c.shadowColor = "rgba(28,62,108,.36)"; c.shadowBlur = W * .05; c.shadowOffsetY = Hh * .045; }
    c.imageSmoothingQuality = "high"; c.drawImage(a, -aw / 2, -ah / 2, aw, ah); c.restore();
    return cv;
  }
  const blob = (cv, type, q) => new Promise((ok) => cv.toBlob(ok, type, q));
  async function shown(f) {
    if (!f.thumb) { const cv = await draw(f, 320 / Math.max(f.w, f.h)); f.thumb = cv.toDataURL("image/jpeg", .82).split(",")[1]; if (!f.size) f.size = (await blob(await draw(f), "image/png")).size; save(); }
    return { id: f.id, name: f.name, size: f.size, created_at: f.at, prompt: f.prompt, shape: f.shape, seed: f.seed, w: f.w, h: f.h, thumb: f.thumb };
  }
  const changed = (words, look) => {
    const w = words.toLowerCase(), l = { ...look };
    if (/night|dark|black/.test(w)) l.dark = true; else if (/day|light|blue|morning/.test(w)) l.dark = false;
    if (/closer|bigger|zoom in/.test(w)) l.zoom = (l.zoom || 1) * 1.35; if (/further|farther|smaller|zoom out/.test(w)) l.zoom = (l.zoom || 1) * .74;
    if (/other way|flip|mirror|turn/.test(w)) l.flip = !l.flip;
    return JSON.stringify(l) === JSON.stringify(look) ? null : l;
  };

  /* ---------------- answers ---------------- */
  const running = new Map(); // chat id -> what stops it
  const lines = (work) => {
    const enc = new TextEncoder(); let gone = false;
    return new Response(new ReadableStream({ async start(c) { const send = (o) => { if (!gone) try { c.enqueue(enc.encode(typeof o === "string" ? o : JSON.stringify(o) + "\n")); } catch { gone = true; } }; try { await work(send); } catch (e) { send({ t: "error", v: e.message }); } if (!gone) try { c.close(); } catch { /* the page left */ } }, cancel() { gone = true; } }), { status: 200, headers: { "Content-Type": "application/x-ndjson" } });
  };
  const LIST = QA.map((a) => `- ${a.ask}`).join("\n");
  const HONEST = `There's no AI behind this practice copy, so it can't make up an answer to that. On a real card it would.\n\nThese have real, written answers. Press New chat and pick one, or type it:\n\n${LIST}`;
  const NOFILE = "This practice copy doesn't read your own files. On a real card yours lands in `/work` and the AI opens it with Python.\n\nTo see how that goes, start a new chat with **Here's a CSV, find what's odd in it**. It uses the September file that's already in your list.";
  const pick = (m) => { const t = m.trim().toLowerCase(), i = QA.findIndex((a) => a.ask.toLowerCase() === t); return i >= 0 ? i : QA.findIndex((a) => a.match.test(m)); };
  function chat(b) {
    const text = String(b.message || "").trim(); if (!text) throw err(400, "Say something first.");
    if (!on() || st.machine.status !== "running") throw err(400, on() ? "Your machine is still starting." : "Start your workspace first.");
    let c = b.chatId ? st.chats.find((x) => x.id === +b.chatId) : null; if (b.chatId && !c) throw err(404, "Not found.");
    if (c && running.has(c.id)) throw err(400, "It's still answering your last message.");
    const files = (b.fileIds || []).map((id) => st.files.find((f) => f.id === id)).filter(Boolean), own = files.some((f) => f.name !== "september-sales.csv" && f.kind !== "picture");
    const i = own ? -1 : pick(text), a = i >= 0 ? QA[i] : { text: own ? NOFILE : HONEST }, fresh = !c;
    if (!c) { c = { id: ++st.seq, title: titleFrom(text), messages: [] }; st.chats.push(c); }
    c.model = st.machine.model; c.at = Date.now(); const ctl = { stop: false }; running.set(c.id, ctl);
    c.messages.push({ role: "user", content: text, qa: i });
    const tools = (a.steps || []).map((s) => ({ role: "tool", name: "run_python", content: s.out, code: s.code }));
    c.pend = [...tools, { role: "assistant", content: a.text }]; save(); // if the page is closed, the answer is there when it's back
    return lines(async (send) => {
      const t0 = Date.now(), id = c.id, now = () => st.chats.find((x) => x.id === id);
      const nap = async (ms) => { for (let k = 0; k < ms && !ctl.stop; k += 60) await sleep(Math.min(60, ms - k)); };
      let said = "", ran = 0;
      send({ t: "chat", id, title: c.title });
      try {
        await nap(500);
        const reads = [...new Set([...files.map((f) => f.name), ...(a.file ? [a.file] : [])])];
        for (const n of reads) { if (ctl.stop) break; send({ t: "step", id: "f" + n, label: `Read ${n}`, state: "run" }); await nap(500); send({ t: "step", id: "f" + n, label: `Read ${n}`, detail: "1 KB", state: "done" }); }
        for (const [k, s] of (a.steps || []).entries()) { if (ctl.stop) break; send({ t: "step", id: "s" + k, label: "Wrote Python and ran it", state: "run", code: s.code }); await nap(700 + s.secs * 1000); if (ctl.stop) break; ran++; send({ t: "step", id: "s" + k, label: "Wrote Python and ran it", detail: `${s.secs} s on your card`, state: "done", code: s.code, out: s.out }); }
        const w = a.text.split(/(?<=\s)/);
        for (let k = 0; k < w.length && !ctl.stop; k += 3) { const v = w.slice(k, k + 3).join(""); said += v; send({ t: "token", v }); await nap(48); }
      } finally {
        running.delete(id); const n = now();
        if (n) { n.messages.push(...tools.slice(0, ran), ...(said ? [{ role: "assistant", content: said }] : [])); delete n.pend; n.at = Date.now(); if (fresh && a.title && !ctl.stop) n.title = a.title; if (on()) st.machine.quietAt = Date.now(); save(); }
      }
      send(ctl.stop ? { t: "done", stopped: true } : { t: "done", secs: +((Date.now() - t0) / 1000).toFixed(1) });
    });
  }
  const settle = (c) => { if (c.pend && !running.has(c.id)) { c.messages.push(...c.pend); delete c.pend; save(); } return c; };
  // a shared chat's link says which questions are in it, so it opens on another device too
  const slugOf = (c, steps) => { const q = c.messages.filter((m) => m.role === "user").slice(0, 5).map((m) => ((m.qa ?? pick(m.content)) & 255).toString(16).padStart(2, "0")); return `ca${steps ? 1 : 0}${q.length}${q.join("").padEnd(10, "f")}${hex(6)}`; };
  function shared(slug) {
    if (st?.shares[slug]) return st.shares[slug].off ? null : st.shares[slug];
    const m = slug.match(/^ca([01])([1-5])([0-9a-f]{10})[0-9a-f]{6}$/); if (!m) return null;
    const list = m[3].slice(0, +m[2] * 2).match(/../g).map((x) => parseInt(x, 16)).filter((i) => QA[i]); if (!list.length) return null;
    return { title: QA[list[0]].title, model: "Qwen4 35B", at: Date.now() - 3 * H * 1e3, messages: list.flatMap(answered).filter((x) => m[1] === "1" || x.role !== "tool") };
  }

  /* ---------------- gifts: the link holds the minutes, so it opens on any device ---------------- */
  const codeOf = (min, exp) => "61f7" + min.toString(16).padStart(4, "0") + Math.floor(exp / 1000).toString(16).padStart(8, "0") + hex(24);
  function look(code) {
    const mine = st?.gifts.find((g) => g.code === code); if (mine) return mine.state === "open" ? { state: "open", seconds: mine.seconds, until: mine.until, expires: mine.exp } : { state: mine.state === "taken" ? "taken" : "gone" };
    const m = String(code).match(/^61f7([0-9a-f]{4})([0-9a-f]{8})[0-9a-f]{24}$/); if (!m) return { state: "gone" };
    if (st?.taken.includes(code)) return { state: "taken" };
    const min = parseInt(m[1], 16), exp = parseInt(m[2], 16) * 1000 || Date.now() + 6 * DAY;
    return min >= 15 && exp > Date.now() ? { state: "open", seconds: min * 60, until: exp, expires: exp } : { state: "gone" };
  }
  const canGive = () => { const all = sum(st.grants.filter((g) => g.kind !== "bought" && g.exp > Date.now() + H * 1e3), (g) => Math.floor(g.s)), room = on() ? Math.floor(left() - CFG.cards[st.machine.card].startMin * 60 * factor()) : Infinity, c = Math.max(0, Math.min(all, room)); return c >= minGift ? c : 0; };
  const minGift = Math.ceil(CFG.cards[0].startMin / 15) * 900;

  /* ---------------- the same addresses as the engine ---------------- */
  const cards = () => CFG.cards.map((c, i) => ({ ...c, unlocked: st.held >= c.min, open: true, hours: left() / H / c.factor }));
  const machine = () => { const m = st.machine; return m && { id: m.id, template: "workspace", card: m.card, cardName: `${CFG.cards[m.card].name} · ${CFG.cards[m.card].vram}`, status: m.status, gpu: "Practice", machineId: "Practice", startedAt: m.startedAt, endReason: m.endReason, idleMin: m.idleMin || 0, model: m.model, boot: m.boot, stopping: on() && !!m.stopping, leastUntil: on() ? least() : null }; };
  function me() {
    const t = tierOf(st.held), p = t >= 0 ? CFG.perks[t] : CFG.noTier, bytes = sum(st.files, (f) => f.size || 0) + 24e3;
    return { wallet: st.wallet, live: true, machinesOn: true, pictures: true, shares: true, minHold: CFG.minHold, held: st.held, share: st.held ? .0142 : 0, roundMin: CFG.roundMin, tier: t, perks: p, chargeSeconds: left(), boughtSeconds: sum(st.grants.filter((g) => g.kind === "bought"), (g) => g.s),
      giftSeconds: sum(st.grants.filter((g) => g.kind === "gift"), (g) => g.s), nextExpiry: st.grants.length ? Math.min(...st.grants.map((g) => g.exp)) : null, nextChargeAt: Date.now() + (300 - st.acc) * 1000, cards: cards(), machine: machine(),
      storage: { bytes: bytes + (st.snap ? 2400 : 0), snap: st.snap ? 2400 : 0, snapFiles: st.snap?.files || 0, snapAt: st.snap?.at || null, limit: p.spaceGB * 1024 ** 3 }, topups: { open: true, usdPerHour: CFG.usdPerHour, burnShare: CFG.burnShare[Math.max(0, t)] } };
  }
  function start(b) {
    if (on()) throw err(400, "Your machine is already running.");
    const i = +b.card || 0, c = CFG.cards[i]; if (i > Math.max(0, tierOf(st.held))) throw err(400, "That card isn't unlocked yet.");
    if (left() / c.factor < c.startMin * 60) throw err(400, `This card needs ${c.startMin} minutes of charge to start. You're ${Math.ceil(c.startMin - left() / c.factor / 60)} short.`);
    const t = Date.now(); st.machine = { id: ++st.seq, card: i, model: c.models.some((x) => x.id === b.model) ? b.model : c.models[0].id, status: "starting", boot: "booting", bootAt: t, startedAt: t, quietAt: t, idleMin: b.idleMin || 0 };
  }
  const later = (o) => ({ ...o, until: o.until, code: o.state === "open" ? o.code : null });
  async function api(path, method, body, headers) {
    let m; const is = (p, mt = "GET") => p === path && mt === method;
    // open to anybody
    if (is("/api/launch")) return { contract: null, x: null };
    if (is("/api/stats")) return { live: false };
    if (is("/api/log")) return { totals: {} };
    if (is("/api/price")) return { solUsd: CFG.solUsd, usdPerHour: CFG.usdPerHour };
    if (is("/api/auth/nonce", "POST")) return { nonce: "practice", message: "practice" };
    if (is("/api/auth/verify", "POST")) { if (st) { st.signed = true; st.last = Date.now(); } else st = sessionStorage.getItem("vram.gift") ? friend() : owner(); save(); return { token: "practice" }; }
    if (is("/api/auth/out", "POST")) { if (st) { st.signed = false; save(); } return { ok: true }; }
    if (is("/api/gift/look", "POST")) return look(body.code);
    if ((m = path.match(/^\/api\/share\/([a-f0-9]{20})$/)) && method === "GET") { const s = shared(m[1]); if (!s) throw err(404, "Not found."); return { title: s.title, model: s.model, at: s.at, messages: s.messages.map(({ role, content, code }) => ({ role, content, code })) }; }
    if (!st?.signed || headers.get("Authorization") !== "Bearer practice") throw err(401, "Sign in first.");
    tick();
    if (is("/api/me")) return me();
    if (is("/api/machine/start", "POST")) { start(body); save(); return { machine: machine() }; }
    if (is("/api/machine/stop", "POST")) { if (on()) { if (Date.now() - st.machine.bootAt < 5e3) st.machine.stopping = true; else end("stopped by owner"); save(); } return { machine: machine() }; }
    if (is("/api/machine/idle", "POST")) { if (on()) { st.machine.idleMin = body.minutes || 0; st.machine.quietAt = Date.now(); save(); } return { machine: machine() }; }
    if (is("/api/snapshot")) { if (!st.snap) throw err(404, "Nothing saved yet."); return new Response(await tar(), { headers: { "Content-Type": "application/gzip" } }); }
    // chats
    if (is("/api/chats")) return { chats: st.chats.slice().sort((a, b) => b.at - a.at).map((c) => ({ id: c.id, title: c.title, updated_at: c.at })) };
    if (is("/api/chats/from", "POST")) { const s = shared(body.slug); if (!s) throw err(404, "That chat isn't shared anymore."); const c = { id: ++st.seq, title: s.title, at: Date.now(), model: s.model, messages: s.messages.filter((x) => x.role !== "tool").map((x) => ({ ...x })) }; st.chats.push(c); save(); return { chat: { id: c.id, title: c.title } }; }
    if (is("/api/chat", "POST")) return chat(body);
    if ((m = path.match(/^\/api\/chats\/(\d+)(\/stop|\/share)?$/))) {
      const c = st.chats.find((x) => x.id === +m[1]); if (!c) throw err(404, "Not found.");
      if (m[2] === "/stop") { const r = running.get(c.id); if (r) r.stop = true; return { ok: true }; }
      if (m[2] === "/share") {
        if (method === "DELETE") { if (c.share) st.shares[c.share.slug] = { off: true }; delete c.share; save(); return { ok: true }; }
        settle(c); const steps = !!body.steps, slug = c.share?.slug || slugOf(c, steps);
        st.shares[slug] = { title: c.title, model: CFG.cards.flatMap((x) => x.models).find((x) => x.id === c.model)?.name || c.model, at: Date.now(), messages: c.messages.filter((x) => steps || x.role !== "tool") };
        c.share = { slug, steps, at: Date.now() }; save(); return { share: c.share };
      }
      if (method === "DELETE") { const r = running.get(c.id); if (r) r.stop = true; if (c.share) st.shares[c.share.slug] = { off: true }; st.chats = st.chats.filter((x) => x !== c); save(); return { ok: true }; }
      settle(c); return { id: c.id, title: c.title, model: c.model, writing: running.has(c.id), share: c.share || null, messages: c.messages };
    }
    // files and pictures
    if (is("/api/files")) return { files: st.files.slice().sort((a, b) => b.at - a.at).map((f) => ({ id: f.id, name: f.name, title: f.prompt || f.name, size: f.size, created_at: f.at, kind: f.kind })) };
    if (is("/api/files", "POST")) { if (body.size > 150e3) throw err(400, "The practice copy keeps files up to 150 KB."); const f = { id: ++st.seq, name: decodeURIComponent(headers.get("X-File-Name") || "file"), size: body.size, at: Date.now(), kind: "file", text: await body.text() }; st.files.push(f); save(); return { file: { id: f.id, name: f.name, title: f.name, size: f.size, created_at: f.at, kind: f.kind } }; }
    if ((m = path.match(/^\/api\/files\/(\d+)$/))) {
      const f = st.files.find((x) => x.id === +m[1]); if (!f) throw err(404, "Not found.");
      if (method === "DELETE") { st.files = st.files.filter((x) => x !== f); save(); return { ok: true }; }
      return new Response(f.kind === "picture" ? await blob(await draw(f), "image/png") : f.text);
    }
    if (is("/api/pictures")) return { pictures: await Promise.all(st.files.filter((f) => f.kind === "picture").sort((a, b) => b.id - a.id).map(shown)) };
    if (is("/api/pictures", "POST")) return make(body);
    // keys
    if (is("/api/keys")) return { keys: st.keys.slice().reverse().map(({ key, ...k }) => k), max: CFG.keysMax, idleMin: CFG.keyIdleMin };
    if (is("/api/keys", "POST")) { if (st.keys.length >= CFG.keysMax) throw err(400, `${CFG.keysMax} keys is the most. Delete one first.`); const key = "vram_" + hex(48), k = { id: ++st.seq, name: String(body.name || "").trim().slice(0, 40) || `Key ${st.keys.length + 1}`, hint: key.slice(-4), autostart: !!body.autostart, createdAt: Date.now(), lastUsed: null, key }; st.keys.push(k); save(); return { key: k }; }
    if ((m = path.match(/^\/api\/keys\/(\d+)$/))) { const k = st.keys.find((x) => x.id === +m[1]); if (!k) throw err(404, "That key is gone."); if (method === "DELETE") st.keys = st.keys.filter((x) => x !== k); else k.autostart = !!body.autostart; save(); return { key: { ...k, key: undefined } }; }
    // gifts
    if (is("/api/gifts")) return { gifts: st.gifts.slice().sort((a, b) => (b.state === "open") - (a.state === "open") || b.id - a.id).map(later), canGive: canGive(), min: minGift / 60, bought: me().boughtSeconds, days: CFG.giftDays };
    if (is("/api/gifts", "POST")) {
      const sec = Math.round(body.minutes * 60); if (!(sec >= minGift)) throw err(400, `${minGift / 60} minutes is the least you can give.`); if (sec > canGive()) throw err(400, "That's more than you can give.");
      let need = sec, exp = Infinity; for (const g of st.grants.filter((x) => x.kind !== "bought").sort((a, b) => b.exp - a.exp)) { const t = Math.min(g.s, need); if (t <= 0) break; g.s -= t; need -= t; exp = Math.min(exp, g.exp); }
      const g = { id: ++st.seq, seconds: sec, state: "open", createdAt: Date.now(), until: Math.min(exp, Date.now() + CFG.giftDays * DAY), exp, code: codeOf(sec / 60, exp) }; st.gifts.push(g); save(); return { gift: later(g) };
    }
    if ((m = path.match(/^\/api\/gifts\/(\d+)$/)) && method === "DELETE") { const g = st.gifts.find((x) => x.id === +m[1]); if (!g) throw err(404, "That link is gone."); if (g.state === "taken") throw err(400, "Too late, somebody already took it."); if (g.state === "open") { g.state = "back"; g.doneAt = Date.now(); st.grants.push({ s: g.seconds, exp: g.exp, kind: "hour" }); save(); } return { gift: later(g) }; }
    if (is("/api/gift/claim", "POST")) {
      const g = look(body.code); if (g.state !== "open") throw err(400, g.state === "taken" ? "Somebody already took this one." : "This link doesn't work anymore.");
      const mine = st.gifts.find((x) => x.code === body.code); if (mine) { mine.state = "taken"; mine.doneAt = Date.now(); } else st.taken.push(body.code);
      st.grants.push({ s: g.seconds, exp: g.expires, kind: "gift" }); save(); return { seconds: g.seconds };
    }
    // buying hours: the practice wallet says yes by itself
    if (is("/api/topup", "POST")) { const c = CFG.cards[body.card], t = tierOf(st.held), usd = CFG.usdPerHour[body.card] * body.hours * (1 - (t >= 0 ? CFG.perks[t].discount : 0)), sol = usd / CFG.solUsd, q = { id: ++st.seq, card: body.card, hours: body.hours, usd: +usd.toFixed(2), sol: sol.toFixed(4), burnSol: (sol * CFG.burnShare[Math.max(0, t)]).toFixed(4), to: "Practice", url: "#", s: body.hours * H * c.factor }; st.topups.push(q); save(); return q; }
    if ((m = path.match(/^\/api\/topup\/(\d+)$/))) { const q = st.topups.find((x) => x.id === +m[1]); if (!q) throw err(404, "Not found."); if (q.paid && !q.done && Date.now() - q.paid > 1800) { q.done = true; st.grants.push({ s: q.s, exp: Date.now() + CFG.boughtDays * DAY, kind: "bought" }); save(); } return { done: !!q.done }; }
    if ((m = path.match(/^\/api\/practice\/pay\/(\d+)$/))) { await sleep(900); const q = st.topups.find((x) => x.id === +m[1]); q.paid = Date.now(); save(); return { ok: true }; }
    throw err(404, "Not found.");
  }
  function make(b) {
    if (!on() || st.machine.status !== "running") throw err(400, "Start your card first.");
    const words = String(b.prompt || "").trim(), from = b.from && st.files.find((f) => f.id === +b.from);
    let s, lk = {};
    if (from) { s = SCENES[from.scene]; lk = changed(words, from.look); if (!lk) throw err(400, "This practice copy knows a few changes: at night, by day, closer, further away, the other way round."); }
    else { s = SCENES.find((x) => x.prompt.toLowerCase() === words.toLowerCase()) || [...SCENES].reverse().find((x) => x.re.test(words)); if (!s) throw err(400, "There's no picture model behind this practice copy. It can make the four pictures it suggests, as a square, wide or tall."); }
    return lines(async (send) => {
      if (!st.machine.pics) { for (let gb = 0; gb <= 16; gb += 2) { send({ t: "stage", s: "downloading", gb, of: 16 }); await sleep(220); } send({ t: "stage", s: "loading" }); await sleep(700); st.machine.pics = true; }
      for (let k = 0; k <= 4; k++) { send({ t: "stage", s: "making", step: k, of: 4 }); await sleep(650); }
      const f = { id: ++st.seq, kind: "picture", at: Date.now(), ...picture(s, SIZE[b.size] ? b.size : "square", lk, words) }; const out = await shown(f);
      st.files.push(f); if (on()) st.machine.quietAt = Date.now(); save(); send({ t: "done", secs: 3.1, picture: out });
    });
  }
  // the address other apps would call, for "Try the key"
  async function v1(path, headers) {
    const k = st?.keys.find((x) => `Bearer ${x.key}` === headers.get("Authorization")), no = (status, code, message) => new Response(JSON.stringify({ error: { code, message } }), { status, headers: { "Content-Type": "application/json" } });
    if (!k) return no(401, "invalid_api_key", "That key doesn't work. Make one in the app, under Use it anywhere.");
    tick(); k.lastUsed = Date.now(); save();
    if (!on() && k.autostart) { start({ card: Math.max(0, tierOf(st.held)), idleMin: CFG.keyIdleMin }); save(); }
    if (!on()) return no(409, "card_off", "Your card is off."); if (st.machine.status !== "running") return no(503, "card_starting", "Your card is starting. Try again in a moment.");
    return lines(async (send) => { await sleep(600); for (const w of ["Hello ", "from ", "your ", "card."]) { send(`data: ${JSON.stringify({ choices: [{ delta: { content: w } }] })}\n\n`); await sleep(90); } send("data: [DONE]\n\n"); });
  }
  // the saved workspace, as a real .tar.gz
  async function tar() {
    const enc = new TextEncoder(), parts = [];
    for (const [name, text] of [["work/september-sales.csv", CSV], ...QA.flatMap((a) => a.steps || []).map((s, i) => [`work/${["odd", "average", "fees"][i]}.py`, s.code])]) {
      const d = enc.encode(text), h = new Uint8Array(512), put = (s, o) => h.set(enc.encode(s), o), oct = (n, l) => n.toString(8).padStart(l - 1, "0") + "\0";
      put(name, 0); put("0000644\0", 100); put("0000000\0", 108); put("0000000\0", 116); put(oct(d.length, 12), 124); put(oct(Math.floor(Date.now() / 1000), 12), 136); put("        ", 148); put("0", 156); put("ustar\0", 257); put("00", 263);
      put(h.reduce((a, b) => a + b, 0).toString(8).padStart(6, "0") + "\0 ", 148); parts.push(h, d, new Uint8Array((512 - (d.length % 512)) % 512));
    }
    parts.push(new Uint8Array(1024)); return new Response(new Blob(parts).stream().pipeThrough(new CompressionStream("gzip"))).blob();
  }

  /* ---------------- in front of every request the page makes ---------------- */
  const real = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const u = new URL(typeof input === "string" ? input : input.url || String(input), location.href);
    if (u.host !== HOST) return real(input, init);
    const headers = new Headers(init.headers || {}), method = (init.method || "GET").toUpperCase(); await sleep(60);
    try {
      if (u.pathname.startsWith("/v1/")) return await v1(u.pathname, headers);
      const b = init.body, r = await api(u.pathname, method, typeof b === "string" ? JSON.parse(b || "{}") : b || {}, headers);
      return r instanceof Response ? r : new Response(JSON.stringify(r), { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (e) { return new Response(JSON.stringify({ error: e.message }), { status: e.status || 500, headers: { "Content-Type": "application/json" } }); }
  };
  // another tab changed something
  addEventListener("storage", (e) => { if (e.key === KEY && !running.size) { try { st = JSON.parse(e.newValue); } catch { st = null; } } });

  /* ---------------- the line at the top ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const bar = document.getElementById("pracBar"); if (!bar) return;
    bar.addEventListener("click", (e) => {
      if (e.target.closest("[data-prac=skip]")) skip();
      if (e.target.closest("[data-prac=over]")) { over = true; localStorage.removeItem(KEY); localStorage.removeItem("vram.token"); sessionStorage.clear(); location.href = "app.html"; setTimeout(() => location.reload(), 50); }
    });
    const put = (id, l) => { const el = document.getElementById(id); if (el) el.replaceChildren(...l.map((t) => Object.assign(document.createElement("button"), { type: "button", textContent: t }))); };
    put("ideas", QA.slice(0, 5).map((a) => a.ask)); put("pcIdeas", SCENES.map((s) => s.prompt)); // the questions it can really answer
    const inn = () => { const on = !!(st?.signed && localStorage.getItem("vram.token")); bar.toggleAttribute("data-in", on); const m = st?.machine; bar.querySelector("small").textContent = on && m && ["starting", "booting"].includes(m.status) ? `Sped up. A real card takes ${CFG.cards[m.card].ready}.` : ""; };
    inn(); setInterval(inn, 500);
  });
})();
