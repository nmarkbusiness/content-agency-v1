/* ------------------------------------------------------------------
   THE SAMPLE ADS
   Each business below gets the same 12 formats. Change any words here.
   In "chat", a line starting with > is sent from your side.
------------------------------------------------------------------- */
const BUSINESSES = {
  coach: {
    podcast: "Why do founders hire smart people and then overrule them?",
    founder: "Your team is waiting on you. All of them.",
    street: "What's one decision your boss should let you make?",
    skit: "\"I just need a quick yes.\" That's the ninth one today.",
    whiteboard: "Draw your org chart. Now draw who really decides.",
    client: "Before coaching, what did a normal Tuesday look like?",
    pov: "POV: it's your day off and Slack found you",
    screen: "Let's count how many of these meetings need you",
    static: "Your team is waiting on you.",
    carousel: "5 decisions to hand over this month",
    note: ["Things only I can do", "Approve the invoice", "Pick the font", "Reply to that one client", "Run the company"],
    chat: ["quick q when you have a sec", "also need your ok on the deck", ">on it", "and one more thing"]
  },
  cfo: {
    podcast: "Your accountant tells you what happened. Who tells you what's next?",
    founder: "Profitable on paper. Nervous on payday.",
    street: "Do you know what your company made last month?",
    skit: "\"Can we afford it?\" \"Let me check the bank app.\"",
    whiteboard: "Here's where the cash goes when sales go up",
    client: "How did you decide who to hire before you had a forecast?",
    pov: "POV: payroll runs tomorrow and a client hasn't paid",
    screen: "Watch me build a 13-week cash forecast",
    static: "Profitable on paper. Nervous on payday.",
    carousel: "The 13-week cash forecast in 6 slides",
    note: ["Ask the accountant", "Can we afford two hires?", "Why is cash down?", "What did March make?", "He does taxes. Ask who?"],
    chat: ["can we make the offer?", ">think so", "think so??", ">checking the bank app"]
  },
  recruiter: {
    podcast: "The best rep in your market isn't reading job posts",
    founder: "You find out in month four. You pay from day one.",
    street: "What would make you leave the job you have?",
    skit: "\"Sell me this pen.\" \"Is this still the interview?\"",
    whiteboard: "Who sees your job post, and who never will",
    client: "What did your last bad sales hire teach you?",
    pov: "POV: 200 resumes and nobody you'd call back",
    screen: "Let's fix this job post line by line",
    static: "Would you hire your last rep again?",
    carousel: "7 questions that show who can close",
    note: ["Interview notes", "Great energy", "Knows our space", "Asked no questions", "Hire??"],
    chat: [">how's the new rep?", "great attitude", ">and pipeline?", "great attitude"]
  },
  it: {
    podcast: "Nobody thanks IT until the server is down",
    founder: "When did you last test a backup?",
    street: "Is your work password also your Netflix password?",
    skit: "\"Who set up the server?\" \"Dave.\" \"Where's Dave?\"",
    whiteboard: "The first hour after a breach, step by step",
    client: "Who fixed your computers before you had an IT team?",
    pov: "POV: you run the company and the printer",
    screen: "Let's see which ex-employees can still log in",
    static: "Dave left in March. Dave can still log in.",
    carousel: "What to do in the first hour of a breach",
    note: ["Passwords", "Office wifi: Welcome1", "Bank: same one", "Server: ask Dave", "Dave left in March"],
    chat: ["is the internet down", "is it just me", "hello?", ">restarting it"]
  }
};

/* To show a real video, set video to its file, e.g. "videos/podcast.mp4" */
const FORMATS = [
  { id: "podcast",    name: "Podcast clip",       video: "" },
  { id: "static",     name: "Static image",       video: "" },
  { id: "street",     name: "Street interview",   video: "" },
  { id: "chat",       name: "Text thread",        video: "" },
  { id: "whiteboard", name: "Whiteboard lesson",  video: "" },
  { id: "skit",       name: "Skit",               video: "" },
  { id: "note",       name: "Notes screenshot",   video: "" },
  { id: "founder",    name: "Founder to camera",  video: "" },
  { id: "carousel",   name: "Carousel",           video: "" },
  { id: "client",     name: "Client interview",   video: "" },
  { id: "screen",     name: "Screen recording",   video: "" },
  { id: "pov",        name: "Point of view",      video: "" }
];

/* ---------- Drawings (stand-ins until there is real footage) ---------- */
const C = { ink: "#0d3a2d", pink: "#ffb6ca", gold: "#ffc42e", sky: "#bfe0f4", red: "#e4432b", white: "#fff" };

/* A person: x = center, y = top of head, s = size, then colors */
function person(x, y, s, skin, hair, shirt, long) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${long ? `<path d="M-33 32C-36-8 36-8 33 32L38 92H-38Z" fill="${hair}"/>` : ""}
    <path d="M-72 420V148C-72 112-44 98-15 94H15C44 98 72 112 72 148V420Z" fill="${shirt}"/>
    <path d="M-13 62H13V96C13 108-13 108-13 96Z" fill="${skin}"/>
    <path d="M-26 28C-26-4 26-4 26 28V46C26 88-26 88-26 46Z" fill="${skin}"/>
    <path d="M-29 40C-34-14 34-16 29 40C24 22 8 20-6 22C-18 22-26 28-29 40Z" fill="${hair}"/>
  </g>`;
}
const mic = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-5" y="20" width="10" height="70" fill="${C.ink}"/><rect x="-13" y="-22" width="26" height="46" rx="13" fill="${C.ink}"/><path d="M-13-4H13M-13 6H13" stroke="#fff" stroke-width="2"/></g>`;

const SCENES = {
  podcast: `<rect width="270" height="480" fill="${C.gold}"/><rect y="228" width="270" height="6" fill="${C.ink}"/>
    ${person(140, 44, .98, "#8a5638", "#20140f", C.white)}${mic(76, 158, 28)}
    <rect y="234" width="270" height="246" fill="${C.pink}"/>${person(130, 278, .98, "#f0bf9d", "#7a3b1d", C.ink, true)}${mic(206, 392, -28)}`,
  founder: `<rect width="270" height="480" fill="${C.sky}"/><rect x="22" y="40" width="74" height="104" fill="#fff"/><path d="M22 92H96M59 40V144" stroke="${C.sky}" stroke-width="6"/>
    <path d="M226 300C190 240 206 196 222 176C236 206 250 246 236 300Z" fill="${C.ink}"/>${person(138, 128, 1.5, "#e2a883", "#2a1a12", C.red)}`,
  street: `<rect width="270" height="480" fill="${C.pink}"/><path d="M0 60H70V480H0ZM196 20H270V480H196Z" fill="${C.red}"/><path d="M14 90h16v24H14zM42 90h16v24H42zM14 140h16v24H14zM42 140h16v24H42zM212 54h16v24h-16zM240 54h16v24h-16zM212 104h16v24h-16zM240 104h16v24h-16z" fill="${C.pink}"/>
    ${person(150, 130, 1.4, "#6d4229", "#17100c", C.gold, true)}<path d="M-10 430L84 292L108 308L30 470Z" fill="${C.ink}"/>${mic(106, 262, 24)}`,
  skit: `<rect width="270" height="480" fill="${C.white}"/><rect y="0" width="270" height="250" fill="${C.sky}"/>
    ${person(74, 120, .98, "#f0bf9d", "#c98a2b", C.ink)}${person(200, 104, .98, "#8a5638", "#20140f", C.pink, true)}
    <rect y="296" width="270" height="184" fill="${C.gold}"/><rect x="88" y="262" width="74" height="36" rx="3" fill="${C.ink}"/><rect x="26" y="276" width="20" height="22" fill="${C.red}"/>`,
  whiteboard: `<rect width="270" height="480" fill="${C.ink}"/><rect x="18" y="44" width="234" height="190" fill="#fff"/>
    <g fill="none" stroke="${C.ink}" stroke-width="4"><rect x="40" y="66" width="52" height="32"/><rect x="40" y="156" width="52" height="32"/><path d="M92 82H134M92 172C120 172 118 100 134 90"/></g>
    <circle cx="156" cy="84" r="21" fill="none" stroke="${C.red}" stroke-width="5"/>
    ${person(186, 168, 1.22, "#f0bf9d", "#3a2417", C.gold)}<path d="M112 330L128 214L148 218L142 350Z" fill="${C.gold}"/><circle cx="138" cy="208" r="13" fill="#f0bf9d"/>`,
  client: `<rect width="270" height="480" fill="${C.red}"/><path d="M190 0H270V480H190Z" fill="${C.gold}"/><path d="M38 480V270C38 224 210 224 210 270V480Z" fill="${C.ink}"/>
    ${person(124, 134, 1.3, "#a86f4a", "#d8d2cb", C.sky, true)}`,
  pov: `<rect width="270" height="480" fill="${C.gold}"/><path d="M0 150H270V480H0Z" fill="${C.pink}"/><rect x="48" y="90" width="174" height="122" rx="8" fill="${C.ink}"/><rect x="58" y="100" width="154" height="102" fill="#fff"/>
    <rect x="72" y="116" width="84" height="13" fill="${C.red}"/><rect x="72" y="140" width="120" height="9" fill="${C.sky}"/><rect x="72" y="158" width="104" height="9" fill="${C.sky}"/><path d="M34 216H236L256 286H14Z" fill="${C.ink}"/>
    <path d="M0 480V390L76 262C86 248 108 258 102 276L70 480ZM270 480V390L194 262C184 248 162 258 168 276L200 480Z" fill="#e2a883"/>`,
  screen: `<rect width="270" height="480" fill="${C.sky}"/><rect x="16" y="58" width="238" height="232" rx="8" fill="#fff"/><path d="M16 66a8 8 0 0 1 8-8H246a8 8 0 0 1 8 8V84H16Z" fill="${C.ink}"/>
    <g fill="${C.sky}"><rect x="32" y="102" width="206" height="18"/><rect x="32" y="130" width="206" height="18"/><rect x="32" y="186" width="206" height="18"/><rect x="32" y="214" width="206" height="18"/></g><rect x="32" y="158" width="206" height="18" fill="${C.gold}"/>
    <path d="M176 164V200L185 192L192 207L200 203L193 189H205Z" fill="${C.red}" stroke="#fff" stroke-width="2"/>
    <clipPath id="b"><circle cx="212" cy="276" r="42"/></clipPath><g clip-path="url(#b)"><rect x="160" y="220" width="110" height="110" fill="${C.pink}"/>${person(212, 246, .55, "#8a5638", "#20140f", C.ink)}</g>`
};

const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function adHTML(format, words, video) {
  if (video) return `<div class="ad"><video src="${video}" muted loop playsinline autoplay></video></div>`;
  if (format === "static") return `<div class="ad"><div class="fill static"><b>${esc(words)}</b></div></div>`;
  if (format === "carousel") return `<div class="ad"><div class="fill carousel"><b>${esc(words)}</b><div class="dots"><i></i><i></i><i></i><i></i><i></i></div></div></div>`;
  if (format === "note") return `<div class="ad"><div class="fill note"><b>${esc(words[0])}</b>${words.slice(1).map(w => `<p>${esc(w)}</p>`).join("")}</div></div>`;
  if (format === "chat") return `<div class="ad"><div class="fill chat">${words.map(w => w[0] === ">" ? `<p class="me">${esc(w.slice(1))}</p>` : `<p>${esc(w)}</p>`).join("")}</div></div>`;
  return `<div class="ad ${format}"><svg viewBox="0 0 270 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[format]}</svg><p class="cap"><span>${esc(words)}</span></p></div>`;
}

/* ---------- Put the ads on the page ---------- */
const reel = document.getElementById("reel");
function show(key, changed) {
  reel.classList.remove("changed");
  reel.innerHTML = FORMATS.map((f, i) =>
    `<li style="--i:${i}">${adHTML(f.id, BUSINESSES[key][f.id], f.video)}<p class="name">${f.name}</p></li>`).join("");
  if (changed) { void reel.offsetWidth; reel.classList.add("changed"); }
}
document.querySelectorAll('input[name="biz"]').forEach(r => r.addEventListener("change", () => show(r.value, true)));
show(document.querySelector('input[name="biz"]:checked').value);

/* Six hooks on one video, then six formats of the same offer */
document.getElementById("same").innerHTML = [
  "Founders, stop scrolling", "Nobody tells founders this", "3 signs you're the bottleneck",
  "I wish I knew this sooner", "Your team won't say this", "Read this before you hire"
].map(t => adHTML("founder", t)).join("");
document.getElementById("different").innerHTML = ["podcast", "note", "whiteboard", "static", "client", "chat"]
  .map(f => adHTML(f, BUSINESSES.coach[f])).join("");
