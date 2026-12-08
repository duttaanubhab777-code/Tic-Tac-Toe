/* Tic-Tac-Toe — Created by Anubhab Dutta */
const $ = s => document.querySelector(s),
    $$ = s => [...document.querySelectorAll(s)];
const W = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const K = "ttt-v2";
let P = {
    names: ["Player 1", "Player 2"],
    p1: "X",
    series: 3,
    mode: "pvp",
    level: 3,
    w: [0, 0],
    d: 0,
    live: false,
    mute: false,
    theme: matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark"
};
try {
    Object.assign(P, JSON.parse(localStorage.getItem(K) || "{}"));
} catch (e) {}
const save = () => {
    try {
        localStorage.setItem(K, JSON.stringify(P));
    } catch (e) {}
};
const esc = s =>
    String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const sym = i => (i ? (P.p1 === "X" ? "O" : "X") : P.p1);
const played = () => P.w[0] + P.w[1] + P.d;
const mark = s =>
    s === "X"
        ? '<svg class="mk x" viewBox="0 0 100 100"><path pathLength="1" d="M24 24L76 76"/><path pathLength="1" d="M76 24L24 76"/></svg>'
        : '<svg class="mk o" viewBox="0 0 100 100"><circle pathLength="1" cx="50" cy="50" r="27"/></svg>';

/* ---------- professional animated inline SVG icons ---------- */
const ICONS = {
    sun: `<svg class="ico ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><g class="rays"><line x1="12" y1="2.2" x2="12" y2="4.4"/><line x1="12" y1="19.6" x2="12" y2="21.8"/><line x1="4.93" y1="4.93" x2="6.49" y2="6.49"/><line x1="17.51" y1="17.51" x2="19.07" y2="19.07"/><line x1="2.2" y1="12" x2="4.4" y2="12"/><line x1="19.6" y1="12" x2="21.8" y2="12"/><line x1="4.93" y1="19.07" x2="6.49" y2="17.51"/><line x1="17.51" y1="6.49" x2="19.07" y2="4.93"/></g></svg>`,
    moon: `<svg class="ico ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
    soundOn: `<svg class="ico ico-vol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path class="w1" d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path class="w2" d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    soundOff: `<svg class="ico ico-mute" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line class="slash" x1="22" y1="9" x2="16" y2="15"/><line class="slash" x1="16" y1="9" x2="22" y2="15"/></svg>`,
    cpuThink: `<svg class="turn-ico cpu-think" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    trophySm: `<svg class="turn-ico trophy-sm" viewBox="0 0 24 24" fill="none" stroke="url(#gt)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`,
    drawSm: `<svg class="turn-ico draw-sm" viewBox="0 0 24 24" fill="none" stroke="url(#gc)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/></svg>`,
    trophyLg: `<svg class="modal-ico trophy" viewBox="0 0 64 64" fill="none" stroke="url(#gt)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 14h28v15a14 14 0 0 1-28 0V14z" fill="rgba(255,179,71,0.16)"/><path d="M18 19h-6a6 6 0 0 0 0 12h6"/><path d="M46 19h6a6 6 0 0 1 0 12h-6"/><path d="M32 43v9"/><path d="M21 56h22"/><path d="M25 52h14l2 4H23l2-4z"/><path class="sp1" d="M11 10l1.5 3.5L16 15l-3.5 1.5L11 20l-1.5-3.5L6 15l3.5-1.5z" fill="#ffe259" stroke="none"/><path class="sp2" d="M53 8l1.2 2.8L57 12l-2.8 1.2L53 16l-1.2-2.8L49 12l2.8-1.2z" fill="#22d3ee" stroke="none"/><circle class="sp3" cx="50" cy="44" r="2.2" fill="#ff4d8d" stroke="none"/></svg>`,
    partyLg: `<svg class="modal-ico party" viewBox="0 0 64 64" fill="none" stroke="url(#gc)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 50L26 18l20 20L14 50z" fill="rgba(139,92,246,0.18)"/><path d="M21 31l12 12"/><path d="M25 22l17 17"/><path class="sp1" d="M40 12c2 3 6 3 8 0" stroke="#ffe259"/><path class="sp2" d="M46 24c3-1 6 1 8 4" stroke="#22d3ee"/><circle class="sp1" cx="35" cy="14" r="2.5" fill="#ff4d8d" stroke="none"/><circle class="sp2" cx="52" cy="16" r="2.5" fill="#ffe259" stroke="none"/><circle class="sp3" cx="54" cy="36" r="2.5" fill="#22d3ee" stroke="none"/></svg>`,
    drawLg: `<svg class="modal-ico draw" viewBox="0 0 64 64" fill="none" stroke="url(#gc)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="rgba(34,211,238,0.12)"/><line x1="21" y1="26" x2="43" y2="26"/><line x1="21" y1="38" x2="43" y2="38"/><circle class="sp1" cx="14" cy="14" r="2.2" fill="#22d3ee" stroke="none"/><circle class="sp2" cx="52" cy="50" r="2.2" fill="#ff4d8d" stroke="none"/></svg>`,
    scalesLg: `<svg class="modal-ico scales" viewBox="0 0 64 64" fill="none" stroke="url(#gc)" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="32" y1="12" x2="32" y2="52"/><path d="M20 52h24"/><g class="beam"><line x1="12" y1="18" x2="52" y2="18"/><path d="M12 18l-6 14h12l-6-14z" fill="rgba(34,211,238,0.18)"/><path d="M52 18l-6 14h12l-6-14z" fill="rgba(255,77,141,0.18)"/></g><circle cx="32" cy="14" r="3" fill="#8b5cf6" stroke="none"/></svg>`,
    arrowRight: `<svg class="btn-ico ico-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    bolt: `<svg class="btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    share: `<svg class="btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    refresh: `<svg class="btn-ico ico-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
    users: `<svg class="btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
};

let b,
    turn,
    over,
    tm,
    last = { type: "draw", p: 0 };

/* ---------- sound, vibration, toast, confetti ---------- */
let ac;
const tone = (f, d = 0.12, t = 0) => {
    if (P.mute) return;
    try {
        ac = ac || new (window.AudioContext || webkitAudioContext)();
        const o = ac.createOscillator(),
            g = ac.createGain(),
            n = ac.currentTime + t;
        o.frequency.value = f;
        g.gain.setValueAtTime(0.15, n);
        g.gain.exponentialRampToValueAtTime(0.001, n + d);
        o.connect(g);
        g.connect(ac.destination);
        o.start(n);
        o.stop(n + d);
    } catch (e) {}
};
const vib = ms => navigator.vibrate && navigator.vibrate(ms);
const toast = m => {
    const t = $("#toast");
    t.textContent = m;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2200);
};
const cv = $("#fx"),
    cx = cv.getContext("2d");
let ps = [];
function boom(n = 140) {
    cv.width = innerWidth;
    cv.height = innerHeight;
    for (let i = 0; i < n; i++)
        ps.push({
            x: innerWidth / 2,
            y: innerHeight * 0.4,
            vx: (Math.random() - 0.5) * 16,
            vy: -Math.random() * 15 - 3,
            r: 4 + Math.random() * 5,
            c: `hsl(${Math.random() * 360} 90% 60%)`,
            a: 1
        });
    if (ps.length === n) loop();
}
function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    ps = ps.filter(p => p.a > 0);
    ps.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.vx *= 0.99;
        p.a -= 0.008;
        cx.globalAlpha = Math.max(p.a, 0);
        cx.fillStyle = p.c;
        cx.fillRect(p.x, p.y, p.r, p.r * 1.6);
    });
    if (ps.length) requestAnimationFrame(loop);
    else cx.clearRect(0, 0, cv.width, cv.height);
}

/* ---------- theme & sound toggles ---------- */
function swapIcon(el, svg, animate) {
    el.innerHTML = svg;
    if (!animate) return;
    el.classList.remove("pop-ico");
    void el.offsetWidth;
    el.classList.add("pop-ico");
}
function setTheme(t, animate = false) {
    document.documentElement.dataset.theme = P.theme = t;
    swapIcon($("#theme"), t === "dark" ? ICONS.sun : ICONS.moon, animate);
    save();
}
$("#theme").onclick = () =>
    setTheme(P.theme === "dark" ? "light" : "dark", true);
$("#snd").onclick = () => {
    P.mute = !P.mute;
    swapIcon($("#snd"), P.mute ? ICONS.soundOff : ICONS.soundOn, true);
    save();
    tone(600);
};
swapIcon($("#snd"), P.mute ? ICONS.soundOff : ICONS.soundOn, false);
setTheme(P.theme, false);

/* ---------- setup screen ---------- */
const show = v => {
    $("#setup").classList.toggle("hide", v !== "setup");
    $("#game").classList.toggle("hide", v !== "game");
};
function pv() {
    const s = $("#sy .on").dataset.v,
        m = $("#md .on").dataset.v,
        lv = +$("#lv .on").dataset.v,
        n1 = $("#n1").value.trim() || "Player 1",
        n2 =
            m === "cpu"
                ? `Computer Lv${lv}`
                : $("#n2").value.trim() || "Player 2";
    $("#l2").classList.toggle("hide", m === "cpu");
    $("#lvbox").classList.toggle("hide", m !== "cpu");
    $("#lvd").textContent = LV[lv - 1];
    $("#pv").textContent =
        `${n1} plays ${s}, ${n2} plays ${s === "X" ? "O" : "X"}`;
}
function fillSetup() {
    $("#n1").value = P.names[0];
    $("#n2").value = P.names[1];
    $$("#sy button").forEach(x =>
        x.classList.toggle("on", x.dataset.v === P.p1)
    );
    $$("#sr button").forEach(x =>
        x.classList.toggle("on", +x.dataset.v === P.series)
    );
    $$("#md button").forEach(x =>
        x.classList.toggle("on", x.dataset.v === P.mode)
    );
    $$("#lv button").forEach(x =>
        x.classList.toggle("on", +x.dataset.v === P.level)
    );
    pv();
}
$$(".seg").forEach(
    g =>
        (g.onclick = e => {
            const B = e.target.closest("button");
            if (!B || B.disabled) return;
            g.querySelectorAll("button").forEach(x =>
                x.classList.toggle("on", x === B)
            );
            pv();
            tone(600, 0.06);
        })
);
["#n1", "#n2"].forEach(s => ($(s).oninput = pv));
$("#start").onclick = () => {
    P.mode = $("#md .on").dataset.v;
    P.level = +$("#lv .on").dataset.v;
    P.names = [
        $("#n1").value.trim() || "Player 1",
        P.mode === "cpu"
            ? `Computer Lv${P.level}`
            : $("#n2").value.trim() || "Player 2"
    ];
    P.p1 = $("#sy .on").dataset.v;
    P.series = +$("#sr .on").dataset.v;
    P.w = [0, 0];
    P.d = 0;
    P.live = true;
    save();
    tone(660);
    show("game");
    newMatch();
};
$("#st").onclick = () => {
    fillSetup();
    show("setup");
};
$("#rs").onclick = newMatch;

/* ---------- board ---------- */
const bd = $("#bd");
for (let i = 0; i < 9; i++) {
    const c = document.createElement("button");
    c.className = "cell";
    c.style.setProperty("--i", i);
    c.setAttribute("aria-label", "Cell " + (i + 1));
    c.onclick = () => play(i);
    bd.insertBefore(c, $("#wl"));
}
const cells = () => $$(".cell");

function newMatch() {
    clearTimeout(tm);
    b = Array(9).fill(null);
    over = false;
    turn = played() % 2; // first move alternates every match
    bd.classList.remove("new", "shake");
    void bd.offsetWidth;
    bd.classList.add("new");
    cells().forEach(c => {
        c.innerHTML = "";
        c.disabled = false;
        c.classList.remove("win");
    });
    $("#wl").classList.remove("go");
    modal(false);
    score();
    turnUI();
}
function turnUI() {
    const t = $("#turn"),
        thinking = cpu() && turn === 1;
    t.className = "turn";
    void t.offsetWidth;
    t.className = "turn go " + sym(turn).toLowerCase();
    t.innerHTML =
        mark(sym(turn)) +
        `<span>${esc(P.names[turn])}${thinking ? " is thinking…" : "'s turn"}</span>` +
        (thinking ? ICONS.cpuThink : "");
    if (thinking && !over)
        tm = setTimeout(
            () => {
                if (!over && turn === 1) play(aiMove(), true);
            },
            650 + Math.random() * 450
        ); // computer's turn
}
function score(pop) {
    const n = played(),
        cur = over ? n : n + 1;
    $("#mn").textContent =
        cur > P.series ? "Tie-breaker match" : `Match ${cur} of ${P.series}`;
    $("#pb").style.width = Math.min(100, (n / P.series) * 100) + "%";
    $("#sc").innerHTML = [0, 1]
        .map(
            i =>
                `<div class="pc ${sym(i).toLowerCase()} ${turn === i && !over ? "on" : ""}"><div class="pn">${mark(sym(i))}<b>${esc(P.names[i])}</b></div><div class="st"><span><em class="${pop ? "pop" : ""}">${P.w[i]}</em>Won</span><span><em class="${pop ? "pop" : ""}">${P.w[1 - i]}</em>Lost</span><span><em class="${pop ? "pop" : ""}">${P.d}</em>Draw</span></div></div>`
        )
        .join("");
}
function play(i, ai) {
    // single entry point for a move (human tap, computer, or a future online opponent)
    if (over || b[i] !== null || (cpu() && turn === 1 && !ai)) return;
    b[i] = turn;
    const c = cells()[i];
    c.innerHTML = mark(sym(turn));
    c.disabled = true;
    tone(turn ? 520 : 440);
    vib(20);
    const line = W.find(l => l.every(k => b[k] === turn));
    if (line) return end("win", line);
    if (b.every(x => x !== null)) return end("draw");
    turn = 1 - turn;
    score();
    turnUI();
}
function end(type, line) {
    over = true;
    last = { type, p: turn };
    cells().forEach(c => (c.disabled = true));
    const t = $("#turn");
    t.className = "turn go " + sym(turn).toLowerCase();
    if (type === "win") {
        P.w[turn]++;
        line.forEach(k => cells()[k].classList.add("win"));
        const C = [15.67, 50, 84.33],
            [a, z] = [line[0], line[2]];
        let x1 = C[a % 3],
            y1 = C[(a / 3) | 0],
            x2 = C[z % 3],
            y2 = C[(z / 3) | 0];
        const L = Math.hypot(x2 - x1, y2 - y1),
            ux = ((x2 - x1) / L) * 8,
            uy = ((y2 - y1) / L) * 8;
        const ln = $("#wln");
        ln.setAttribute("x1", x1 - ux);
        ln.setAttribute("y1", y1 - uy);
        ln.setAttribute("x2", x2 + ux);
        ln.setAttribute("y2", y2 + uy);
        $("#wl").classList.remove("go");
        void $("#wl").offsetWidth;
        $("#wl").classList.add("go");
        t.innerHTML = `${ICONS.trophySm}<span>${esc(P.names[turn])} wins!</span>`;
        [523, 659, 784, 1047].forEach((f, k) => tone(f, 0.25, k * 0.12));
        vib([40, 40, 80]);
        boom();
    } else {
        P.d++;
        t.className = "turn go";
        t.innerHTML = `${ICONS.drawSm}<span>It's a draw</span>`;
        bd.classList.remove("shake");
        void bd.offsetWidth;
        bd.classList.add("shake");
        tone(330, 0.25);
        tone(262, 0.35, 0.2);
    }
    save();
    score(true);
    setTimeout(() => modal(true), type === "win" ? 1400 : 900);
}

/* ---------- computer opponent (levels 1-5) ---------- */
const LV = [
    "Rookie – plays almost at random",
    "Easy – often misses good moves",
    "Smart – makes a few slips",
    "Expert – rarely slips",
    "Genius – never loses"
];
const CHANCE = [1, 0.6, 0.3, 0.1, 0]; // chance of a random (careless) move per level
const cpu = () => P.mode === "cpu";
const pick = a => a[(Math.random() * a.length) | 0];
const winOf = x => {
    const l = W.find(
        l => x[l[0]] !== null && x[l[0]] === x[l[1]] && x[l[1]] === x[l[2]]
    );
    return l ? x[l[0]] : null;
};
function mm(x, pl, me, d) {
    // minimax: looks at every possible future
    const w = winOf(x);
    if (w !== null) return w === me ? 10 - d : d - 10;
    if (x.every(v => v !== null)) return 0;
    let best = pl === me ? -99 : 99;
    for (let i = 0; i < 9; i++)
        if (x[i] === null) {
            x[i] = pl;
            const s = mm(x, 1 - pl, me, d + 1);
            x[i] = null;
            best = pl === me ? Math.max(best, s) : Math.min(best, s);
        }
    return best;
}
function aiMove() {
    const me = turn,
        free = b.map((v, i) => (v === null ? i : -1)).filter(i => i >= 0);
    if (free.length === 9 && P.level > 1) return pick([0, 2, 4, 6, 8]);
    if (Math.random() < CHANCE[P.level - 1]) return pick(free);
    const sc = free.map(i => {
            b[i] = me;
            const s = mm(b, 1 - me, me, 1);
            b[i] = null;
            return s;
        }),
        top = Math.max(...sc);
    return pick(free.filter((_, k) => sc[k] === top));
}

/* ---------- result modal & share ---------- */
function verdict() {
    const [x, y] = P.w,
        n = played();
    if (n < P.series) return `Match ${n} of ${P.series} played`;
    return x === y
        ? "Series tied"
        : `Winner: ${P.names[x > y ? 0 : 1]} won the series`;
}
function shareText() {
    return `Arcade Tac · Tic-Tac-Toe (${P.series}-match series)\n${P.names[0]} ${P.w[0]} – ${P.w[1]} ${P.names[1]}${P.d ? ` (${P.d} draw${P.d > 1 ? "s" : ""})` : ""}\n${verdict()}`;
}
async function share() {
    const text = shareText();
    try {
        if (navigator.share) {
            await navigator.share({ text });
            return;
        }
    } catch (e) {
        if (e.name === "AbortError") return;
    }
    try {
        await navigator.clipboard.writeText(text);
        toast("Score copied!");
    } catch (e) {
        toast("Could not copy score");
    }
}
function modal(on) {
    const m = $("#modal");
    if (!on) {
        m.classList.add("hide");
        return;
    }
    const [x, y] = P.w,
        n = played(),
        done = n >= P.series,
        tie = done && x === y;
    let ic,
        tt,
        bt = "";
    const shareBtn = `<button class="btn ghost" data-a="share">${ICONS.share}<span>Share score</span></button>`;
    if (!done) {
        ic = last.type === "win" ? ICONS.partyLg : ICONS.drawLg;
        tt =
            last.type === "win"
                ? `${P.names[last.p]} wins match ${n}!`
                : `Match ${n} is a draw`;
        bt = `<button class="btn" data-a="next">${ICONS.arrowRight}<span>Next match</span></button>`;
    } else if (tie) {
        ic = ICONS.scalesLg;
        tt = "The series is tied!";
        bt =
            `<button class="btn" data-a="next">${ICONS.bolt}<span>Play tie-breaker</span></button>` +
            shareBtn;
    } else {
        ic = ICONS.trophyLg;
        tt = `${P.names[x > y ? 0 : 1]} wins the series!`;
        bt =
            shareBtn +
            `<button class="btn" data-a="again">${ICONS.refresh}<span>Play again</span></button>` +
            `<button class="btn ghost" data-a="setup">${ICONS.users}<span>Change players</span></button>`;
        boom(260);
        [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, 0.3, k * 0.13));
    }
    $("#mi").innerHTML = ic;
    $("#mt").innerHTML = esc(tt);
    $("#ms").innerHTML =
        `${esc(P.names[0])} <b>${x}</b> – <b>${y}</b> ${esc(P.names[1])}${P.d ? ` (${P.d} draw${P.d > 1 ? "s" : ""})` : ""}`;
    $("#mb").innerHTML = bt;
    m.classList.remove("hide");
}
$("#mb").onclick = e => {
    const btn = e.target.closest("button[data-a]");
    if (!btn) return;
    const a = btn.dataset.a;
    if (a === "next") newMatch();
    else if (a === "share") share();
    else if (a === "again") {
        P.w = [0, 0];
        P.d = 0;
        save();
        newMatch();
    } else if (a === "setup") {
        modal(false);
        fillSetup();
        show("setup");
    }
};

/* ---------- boot ---------- */
fillSetup();
if (P.live) {
    show("game");
    newMatch();
    if (played() >= P.series) setTimeout(() => modal(true), 500);
}

/* ---------- PWA: offline + install ---------- */
if ("serviceWorker" in navigator)
    addEventListener("load", () =>
        navigator.serviceWorker.register("sw.js").catch(() => {})
    );
let dp;
addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    dp = e;
    $("#inst").classList.remove("hide");
});
$("#inst").onclick = async () => {
    if (!dp) return;
    dp.prompt();
    await dp.userChoice;
    dp = null;
    $("#inst").classList.add("hide");
};
addEventListener("appinstalled", () => {
    $("#inst").classList.add("hide");
    toast("App installed!");
});
