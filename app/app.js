import { DISHES } from "./recipes.js";
import { dishArt, dishArtDataUrl } from "./illustrations.js";
import { cat, catDataUrl } from "./cat.js";

const APP_NAME = "Beatrix Can Cook";
const STORE_KEY = "bcc-v1";
const view = document.getElementById("view");

/* ---------- Storage (on this device only) ---------- */

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || { logs: {} };
  } catch {
    return { logs: {} };
  }
}

function save(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

const logsFor = (id) => load().logs[id] || [];
const isMade = (id) => logsFor(id).length > 0;
const indexOf = (id) => DISHES.findIndex((d) => d.id === id);
const isUnlocked = (i) => i === 0 || isMade(DISHES[i - 1].id);
const madeCount = () => DISHES.filter((d) => isMade(d.id)).length;
const catName = () => load().catName || "";

/* ---------- The kitchen cat ---------- */

const NAME_IDEAS = ["Miso", "Mochi", "Tofu", "Udon", "Yuzu", "Biscuit"];

const CHEERS = [
  "Mmm, smells good already.",
  "Nice and steady.",
  "I'm keeping an eye on things for you.",
  "You're doing great!",
  "Paws crossed!",
  "Take your time. No rush.",
  "Ooh, this is the fun part.",
  "Looking good, chef!",
];

function catLine(dishIdx, n, total) {
  if (n === 1) return "Ready? Let's cook!";
  if (n === total) return "Last step! You've got this.";
  return CHEERS[(dishIdx * 3 + n) % CHEERS.length];
}

const bubble = (pose, text, cls = "") => `
  <div class="cat-says ${cls}">
    ${cat(pose)}
    <p class="bubble"><span class="sr-only">${esc(catName() || "Your cat")} says: </span>${esc(text)}</p>
  </div>`;

/* ---------- Helpers ---------- */

const esc = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

function setPage(title, html) {
  document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  view.innerHTML = html;
  const h1 = view.querySelector("h1");
  if (h1) {
    h1.setAttribute("tabindex", "-1");
    h1.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

/* ---------- Screen wake lock for cook mode ---------- */

let wakeLock = null;
async function keepScreenOn(on) {
  try {
    if (on && "wakeLock" in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => (wakeLock = null));
    } else if (!on && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch {
    /* Not supported or refused: cook mode still works. */
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && location.hash.startsWith("#/cook/")) keepScreenOn(true);
});

/* ---------- Screens ---------- */

function renderWelcome(renaming = false) {
  const current = catName();
  setPage(
    renaming ? "Rename your cat" : "Welcome",
    `<div class="welcome">
      ${cat("wave", "cat cat-hero")}
      <h1>${renaming ? `Rename ${esc(current)}` : "Hello, chef!"}</h1>
      <p class="lede">${
        renaming
          ? "Pick a new name for your kitchen cat."
          : "I'm your new kitchen cat. I'll cook with you, cheer you on, and help when things go a bit wobbly."
      }</p>
      <form id="name-form" class="name-form">
        <label for="cat-name" class="label">${renaming ? "New name" : "What should you call me?"}</label>
        <input id="cat-name" maxlength="20" autocomplete="off" value="${esc(current)}" required>
        <p class="hint">Or pick one:</p>
        <div class="chips">${NAME_IDEAS.map((n) => `<button type="button" class="chip">${n}</button>`).join("")}</div>
        <button class="btn big" type="submit">${renaming ? "Save name" : "That's me!"}</button>
      </form>
    </div>`
  );
  const input = document.getElementById("cat-name");
  view.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      input.value = c.textContent;
      input.focus();
    })
  );
  document.getElementById("name-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    const data = load();
    data.catName = name;
    save(data);
    location.hash = "#/";
    if (!renaming) renderHome();
  });
}

function renderHome() {
  const made = madeCount();
  const nextIdx = DISHES.findIndex((d, i) => isUnlocked(i) && !isMade(d.id));
  const items = DISHES.map((d, i) => {
    const count = logsFor(d.id).length;
    const unlocked = isUnlocked(i);
    let status, cls;
    if (count) {
      status = `✓ Collected · made ${count} ${count === 1 ? "time" : "times"}`;
      cls = "made";
    } else if (unlocked) {
      status = i === nextIdx ? "★ Next up" : "Ready to cook";
      cls = "next";
    } else {
      status = `🔒 Locked · make ${DISHES[i - 1].title} first`;
      cls = "locked";
    }
    return `
      <li>
        <a class="dish-tile ${cls}" href="#/dish/${d.id}" style="--dish:${d.colour}">
          <span class="tile-art">${dishArt(d.id)}</span>
          <span class="tile-text">
            <span class="tile-num">Dish ${i + 1}</span>
            <span class="tile-title">${esc(d.title)}</span>
            <span class="tile-status">${status}</span>
          </span>
        </a>
      </li>`;
  }).join("");

  const message =
    made === DISHES.length
      ? "You collected every dish! I'm so proud. Ask for more recipes!"
      : made === 0
        ? `Hi, it's ${catName()}! Cook a dish to add it to your collection and unlock the next one.`
        : `Keep going! Next up: ${DISHES[nextIdx]?.title ?? ""}.`;

  setPage(
    "",
    `<header class="home-head">
      <h1>${APP_NAME}</h1>
      <p class="lede">My kitchen collection</p>
      ${bubble(made === DISHES.length ? "cheer" : "wave", message, "home-cat")}
      <div class="progress" role="img" aria-label="${made} of ${DISHES.length} dishes collected">
        <div class="progress-bar"><span style="width:${(made / DISHES.length) * 100}%"></span></div>
        <p><strong>${made} of ${DISHES.length}</strong> dishes collected</p>
      </div>
    </header>
    <ol class="ladder">${items}</ol>
    <footer class="foot">
      <p>Your dishes and photos are saved only on this device.</p>
      <p><a href="#/name">Rename ${esc(catName())}</a> · <button class="link-btn" id="reset">Start fresh…</button></p>
    </footer>`
  );

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Delete all collected dishes, photos, notes and the cat's name on this device? This can't be undone.")) {
      localStorage.removeItem(STORE_KEY);
      renderHome();
    }
  });
}

function renderDish(id) {
  const i = indexOf(id);
  const d = DISHES[i];
  if (!d) return (location.hash = "#/");
  const unlocked = isUnlocked(i);
  const logs = logsFor(id);

  const history = logs.length
    ? `<section class="panel">
        <h2>Times you've made this</h2>
        <ul class="history">${logs
          .map(
            (l, n) => `<li><a href="#/card/${id}/${n}">
              ${l.photo ? `<img src="${l.photo}" alt="Your photo of ${esc(d.title)}, ${formatDate(l.date)}">` : `<span class="history-art">${dishArt(id)}</span>`}
              <span>${formatDate(l.date)}<br><span class="stars" aria-label="${l.rating} out of 5 stars">${stars(l.rating)}</span></span>
            </a></li>`
          )
          .join("")}</ul>
      </section>`
    : "";

  const start = unlocked
    ? `<a class="btn big" href="#/cook/${id}/1">Start cooking</a>`
    : `<p class="locked-note">🔒 This dish unlocks after <a href="#/dish/${DISHES[i - 1].id}">${esc(DISHES[i - 1].title)}</a>. Each dish builds on the one before.</p>
       <a class="btn ghost" href="#/cook/${id}/1">Cook it anyway</a>`;

  setPage(
    d.title,
    `<a class="back" href="#/">← Collection</a>
    <article class="dish" style="--dish:${d.colour}">
      <div class="dish-hero">${dishArt(id)}</div>
      <p class="tile-num">Dish ${i + 1} of ${DISHES.length}</p>
      <h1>${esc(d.title)}</h1>
      <p class="lede">${esc(d.tagline)}</p>
      <dl class="facts"><div><dt>Time</dt><dd>${esc(d.time)}</dd></div><div><dt>Makes</dt><dd>${esc(d.makes)}</dd></div></dl>
      <section class="panel new">
        <h2>What's new in this one</h2>
        ${bubble("cook", d.newThing)}
      </section>
      <section class="panel">
        <h2>Ingredients</h2>
        <p class="hint">Tick them off as you get them out.</p>
        <ul class="checklist">${d.ingredients
          .map((ing, n) => `<li><label><input type="checkbox" id="ing-${n}"> <span>${esc(ing)}</span></label></li>`)
          .join("")}</ul>
      </section>
      <section class="panel">
        <h2>Equipment</h2>
        <ul>${d.equipment.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
      </section>
      <p class="safety"><strong>Stay safe:</strong> ${esc(d.safety)}</p>
      <div class="actions">${start}</div>
      ${history}
    </article>`
  );
}

function renderCook(id, n) {
  const d = DISHES[indexOf(id)];
  if (!d) return (location.hash = "#/");
  const total = d.steps.length;
  n = Math.min(Math.max(1, n), total);
  const step = d.steps[n - 1];
  const last = n === total;

  setPage(
    `Step ${n} · ${d.title}`,
    `<div class="cook" style="--dish:${d.colour}">
      <div class="cook-top">
        <a class="back" href="#/dish/${id}">✕ Stop</a>
        <span class="cook-dish">${esc(d.title)}</span>
      </div>
      <div class="progress-bar" aria-hidden="true"><span style="width:${(n / total) * 100}%"></span></div>
      <h1 class="step-num">Step ${n} of ${total}</h1>
      <p class="step-text" aria-live="polite">${esc(step.text)}</p>
      ${bubble(last ? "cheer" : "cook", catLine(indexOf(id), n, total), "cook-cat")}
      <div class="step-notes">
        <p class="look"><strong>👀 Should look like:</strong> ${esc(step.look)}</p>
        <div class="fix">${cat("worried", "cat cat-mini")}<p><strong>If this happens:</strong> ${esc(step.fix)}</p></div>
      </div>
      <details class="cook-ingredients">
        <summary>Show ingredients</summary>
        <ul>${d.ingredients.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </details>
      <p class="hint center">${"wakeLock" in navigator ? "The screen stays on while you cook." : "Tip: turn off auto-lock so the screen stays on."}</p>
      <nav class="cook-nav" aria-label="Steps">
        ${n > 1 ? `<a class="btn ghost big" href="#/cook/${id}/${n - 1}">← Back</a>` : `<span></span>`}
        ${
          last
            ? `<a class="btn big done-btn" href="#/done/${id}">We made it! ✓</a>`
            : `<a class="btn big" href="#/cook/${id}/${n + 1}">Next →</a>`
        }
      </nav>
    </div>`
  );
  keepScreenOn(true);
}

function renderDone(id) {
  const d = DISHES[indexOf(id)];
  if (!d) return (location.hash = "#/");

  setPage(
    `Made it · ${d.title}`,
    `<a class="back" href="#/dish/${id}">← ${esc(d.title)}</a>
    <form class="done" id="done-form" style="--dish:${d.colour}">
      ${cat("cheer", "cat cat-hero")}
      <h1>You made ${esc(d.title)}!</h1>
      <p class="lede">Add it to your collection.</p>

      <div class="field">
        <label for="photo" class="label">Photo <span class="hint">(optional)</span></label>
        <input type="file" id="photo" accept="image/*">
        <div id="preview" class="preview" hidden></div>
      </div>

      <fieldset class="field rating">
        <legend class="label">How did it turn out?</legend>
        ${[1, 2, 3, 4, 5]
          .map(
            (r) => `<input type="radio" name="rating" id="r${r}" value="${r}" ${r === 4 ? "checked" : ""}>
            <label for="r${r}" title="${r} out of 5"><span aria-hidden="true">★</span><span class="sr-only">${r} out of 5 stars</span></label>`
          )
          .join("")}
      </fieldset>

      <div class="field">
        <label for="note" class="label">Note <span class="hint">(optional)</span></label>
        <textarea id="note" rows="3" maxlength="160" placeholder="e.g. Made with Maya and Jess. More miso next time!"></textarea>
      </div>

      <p id="error" class="error" role="alert" hidden></p>
      <button class="btn big" type="submit">Add to my collection</button>
    </form>`
  );

  let photo = null;
  const preview = document.getElementById("preview");
  document.getElementById("photo").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      photo = await shrinkPhoto(file);
      preview.hidden = false;
      preview.innerHTML = `<img src="${photo}" alt="Preview of your photo">`;
    } catch {
      showError("That photo couldn't be opened. Try another one.");
    }
  });

  document.getElementById("done-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const wasUnlocked = DISHES.map((_, i) => isUnlocked(i));
    const data = load();
    const entry = {
      date: new Date().toISOString(),
      rating: Number(new FormData(e.target).get("rating")) || 4,
      note: document.getElementById("note").value.trim(),
      photo,
    };
    data.logs[id] = [...(data.logs[id] || []), entry];
    try {
      save(data);
    } catch {
      return showError("This device is out of space for photos. Try again without a photo.");
    }
    const newly = DISHES.find((_, i) => isUnlocked(i) && !wasUnlocked[i]);
    sessionStorage.setItem("bcc-unlocked", newly ? newly.id : "");
    sessionStorage.setItem("bcc-celebrate", "1");
    location.hash = `#/card/${id}/${data.logs[id].length - 1}`;
  });

  function showError(msg) {
    const el = document.getElementById("error");
    el.textContent = msg;
    el.hidden = false;
  }
}

async function shrinkPhoto(file, max = 1000) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.8);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderCard(id, n) {
  const i = indexOf(id);
  const d = DISHES[i];
  const log = logsFor(id)[n];
  if (!d || !log) return (location.hash = "#/");

  const unlockedId = sessionStorage.getItem("bcc-unlocked");
  const celebrate = sessionStorage.getItem("bcc-celebrate") === "1";
  sessionStorage.removeItem("bcc-unlocked");
  sessionStorage.removeItem("bcc-celebrate");
  const unlocked = unlockedId && DISHES[indexOf(unlockedId)];
  const allDone = madeCount() === DISHES.length;
  const cheer = allDone
    ? "That's every dish! You're a real chef now!"
    : unlocked
      ? `Hooray! You collected ${d.title}. A new dish is unlocked!`
      : `Hooray! ${d.title} again. Practice makes perfect!`;

  setPage(
    `Dish card · ${d.title}`,
    `<a class="back" href="#/">← Collection</a>
    <div class="card-page">
      ${celebrate ? `<div class="confetti" aria-hidden="true">${confetti()}</div>` : ""}
      <h1>Your dish card</h1>
      ${celebrate ? bubble("cheer", cheer, "celebrate-cat") : ""}
      ${unlocked ? `<p class="unlock-banner">🔓 New dish unlocked: <a href="#/dish/${unlocked.id}">${esc(unlocked.title)}</a></p>` : ""}
      <div class="card-wrap"><p class="hint">Drawing your card…</p></div>
      <div class="actions">
        <button class="btn big" id="share" disabled>Share</button>
        <a class="btn ghost" id="download" download="${id}-card.png">Save image</a>
      </div>
      <p id="share-msg" class="hint center" role="status"></p>
    </div>`
  );

  const canvas = await drawCard(d, i, log);
  const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
  const url = URL.createObjectURL(blob);
  const alt = `Dish card: ${d.title}, dish ${i + 1} of ${DISHES.length}, rated ${log.rating} out of 5${log.note ? `. Note: ${log.note}` : ""}.`;
  view.querySelector(".card-wrap").innerHTML = `<img class="card-img" src="${url}" alt="${esc(alt)}">`;
  const dl = document.getElementById("download");
  dl.href = url;

  const shareBtn = document.getElementById("share");
  const file = new File([blob], `${id}-card.png`, { type: "image/png" });
  const canShare = navigator.canShare && navigator.canShare({ files: [file] });
  if (canShare) {
    shareBtn.disabled = false;
    shareBtn.addEventListener("click", async () => {
      try {
        await navigator.share({ files: [file], title: `I made ${d.title}!` });
      } catch {
        /* Share sheet closed. Nothing to do. */
      }
    });
  } else {
    shareBtn.remove();
    dl.classList.remove("ghost");
    dl.classList.add("big");
    document.getElementById("share-msg").textContent = "Save the image, then send it to your friends.";
  }
}

function confetti() {
  const colours = ["#efa45f", "#6f9a5b", "#f5c842", "#e59aa6", "#2f5d7c"];
  return Array.from({ length: 28 }, (_, k) => {
    const left = (k * 37) % 100;
    const delay = ((k * 13) % 20) / 10;
    const shape = k % 3 === 0 ? "petal" : "";
    return `<span class="${shape}" style="left:${left}%;background:${colours[k % colours.length]};animation-delay:${delay}s"></span>`;
  }).join("");
}

/* ---------- Dish card image ---------- */

async function drawCard(d, i, log) {
  const W = 1080, H = 1350;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  const ink = "#4a3b32";
  const serif = '"Patrick Hand", Georgia, serif';
  const round = '"Patrick Hand", "Trebuchet MS", sans-serif';
  try {
    await document.fonts.load('76px "Patrick Hand"');
  } catch {
    /* Fall back to the default fonts. */
  }

  g.fillStyle = "#fbf5ea";
  g.fillRect(0, 0, W, H);
  sketchyRect(g, 40, 40, W - 80, H - 80, 36, ink, 6);

  g.fillStyle = ink;
  g.textAlign = "center";
  g.font = `600 36px ${round}`;
  g.fillText(`${APP_NAME.toUpperCase()}  ·  DISH ${i + 1} OF ${DISHES.length}`, W / 2, 125);

  // Photo, or the dish illustration if there's no photo.
  const px = 100, py = 170, pw = W - 200, ph = 700;
  g.save();
  roundRect(g, px, py, pw, ph, 28);
  g.clip();
  g.fillStyle = d.colour + "33";
  g.fillRect(px, py, pw, ph);
  try {
    if (log.photo) {
      const img = await loadImage(log.photo);
      const scale = Math.max(pw / img.width, ph / img.height);
      const w = img.width * scale, h = img.height * scale;
      g.drawImage(img, px + (pw - w) / 2, py + (ph - h) / 2, w, h);
    } else {
      const art = await loadImage(dishArtDataUrl(d.id));
      g.drawImage(art, px + (pw - 600) / 2, py + (ph - 530) / 2, 600, 530);
    }
  } catch {
    /* Leave the tinted panel if the image fails. */
  }
  g.restore();
  sketchyRect(g, px, py, pw, ph, 28, ink, 5);
  try {
    const kitty = await loadImage(catDataUrl("cheer"));
    g.drawImage(kitty, W - 330, py + ph - 200, 260, 255);
  } catch {
    /* The card still works without the cat. */
  }

  g.fillStyle = ink;
  g.font = `88px ${serif}`;
  fitText(g, d.title, W / 2, 975, W - 160, 88, `{s}px ${serif}`);

  g.font = `64px ${round}`;
  g.fillStyle = "#d88a1c";
  g.fillText(stars(log.rating), W / 2, 1060);

  if (log.note) {
    g.fillStyle = ink;
    g.font = `46px ${serif}`;
    wrap(g, `“${log.note}”`, W / 2, 1130, W - 220, 50, 3);
  }

  g.fillStyle = ink;
  g.font = `36px ${round}`;
  const kitty = catName();
  fitText(g, `Made on ${formatDate(log.date)}${kitty ? ` · with ${kitty} the cat` : ""}`, W / 2, 1270, W - 200, 36, `{s}px ${round}`);
  return c;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// Two slightly offset strokes give a hand-drawn line.
function sketchyRect(g, x, y, w, h, r, colour, width) {
  g.strokeStyle = colour;
  g.lineWidth = width;
  roundRect(g, x, y, w, h, r);
  g.stroke();
  g.globalAlpha = 0.45;
  g.lineWidth = width * 0.5;
  roundRect(g, x + 3, y - 2, w - 4, h + 3, r + 4);
  g.stroke();
  g.globalAlpha = 1;
}

function fitText(g, text, x, y, maxW, size, fontTpl) {
  while (size > 30 && g.measureText(text).width > maxW) {
    size -= 4;
    g.font = fontTpl.replace("{s}", size);
  }
  g.fillText(text, x, y);
}

function wrap(g, text, x, y, maxW, lineH, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "…”");
  }
  lines.forEach((l, k) => g.fillText(l, x, y + k * lineH));
}

/* ---------- Router ---------- */

function route() {
  const [, page, id, n] = location.hash.split("/");
  if (page !== "cook") keepScreenOn(false);
  if (!catName()) renderWelcome(false);
  else if (page === "name") renderWelcome(true);
  else if (page === "dish") renderDish(id);
  else if (page === "cook") renderCook(id, Number(n) || 1);
  else if (page === "done") renderDone(id);
  else if (page === "card") renderCard(id, Number(n) || 0);
  else renderHome();
}

document.addEventListener("keydown", (e) => {
  if (!location.hash.startsWith("#/cook/") || e.target.closest("input, textarea, summary")) return;
  const link =
    e.key === "ArrowRight" ? view.querySelector(".cook-nav .btn:last-child") :
    e.key === "ArrowLeft" ? view.querySelector(".cook-nav a.ghost") : null;
  if (link) link.click();
});

window.addEventListener("hashchange", route);
route();
