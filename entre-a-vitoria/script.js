/* =========================================================
   ENTRE A VITÓRIA E A GLÓRIA — lógica do jogo
   Telas, fluxo das fases, pontuação, equipes, cronômetro,
   conquistas, salvamento local e controles do apresentador.
   ========================================================= */
(function () {
  "use strict";
  const D = window.EVG_DATA, PX = window.EVG_PIXEL, AU = window.EVG_AUDIO;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const LET = "ABCD";

  /* ---------- armazenamento local (tolerante a falhas) ---------- */
  const store = {
    get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* sem armazenamento */ } }
  };
  const SAVE = "evg-save-v1", SETK = "evg-settings-v1";

  const TEAM_PRESETS = [
    { name: "Atenas", color: "#6f9bd1" }, { name: "Esparta", color: "#e0784f" },
    { name: "Crotona", color: "#9fb55e" }, { name: "Siracusa", color: "#e2b54a" }
  ];
  const METERS = [
    { k: "esp", label: "Glória esportiva", icon: "wreath", desc: "Conquistas atléticas e excelência nas provas." },
    { k: "soc", label: "Prestígio social", icon: "amphora", desc: "Reconhecimento individual e familiar." },
    { k: "cid", label: "Prestígio da cidade", icon: "column", desc: "Repercussão coletiva da vitória." }
  ];
  const TYPE_LABEL = { question: "Interpretação", document: "Análise documental", decision: "Decisão estratégica" };

  /* ---------- fluxo ---------- */
  const FLOW = [];
  D.phases.forEach((ph, pi) => {
    FLOW.push({ k: "phase", p: pi });
    if (pi === 0) FLOW.push({ k: "history", p: 0 });
    ph.steps.forEach((id) => FLOW.push({ k: "step", p: pi, id }));
    FLOW.push({ k: "phaseEnd", p: pi });
  });
  FLOW.push({ k: "results" }, { k: "reflection" });
  const STEP_IDS = FLOW.filter((f) => f.k === "step").map((f) => f.id);
  const N_QUESTIONS = STEP_IDS.filter((id) => D.steps[id].type !== "decision").length;

  // máximo possível em cada indicador (para normalizar de 0 a 100)
  const MAX = { esp: 0, soc: 0, cid: 0 };
  STEP_IDS.forEach((id) => {
    const s = D.steps[id];
    ["esp", "soc", "cid"].forEach((k) => {
      if (s.type === "decision") MAX[k] += Math.max.apply(null, s.options.map((o) => o.gain[k])) + s.just.gain[k];
      else MAX[k] += s.gain[k];
    });
  });

  /* ---------- estado ---------- */
  let settings = Object.assign({ projector: false, sfx: true, music: false, timer: 0 }, store.get(SETK) || {});
  let S = null;
  const ui = { screen: "title", narr: 0, teamCount: 2, teamNames: TEAM_PRESETS.map((t) => t.name), picked: null, lastMeters: null };
  let timerState = null;

  function newState(teams, character) {
    return {
      v: 1, character, pos: 0, turn: 0,
      teams: teams.map((t) => ({ name: t.name, color: t.color, pts: 0, ok: 0, tot: 0 })),
      raw: { esp: 0, soc: 0, cid: 0 },
      correct: 0, docs: 0, just: 0, decisions: 0, done: false, ach: [], results: {},
      perm: buildPerms()
    };
  }

  /* ---------- embaralhamento equilibrado das alternativas ----------
     A cada partida, a posição da resposta correta é distribuída por
     igual entre A, B, C e D (e entre A, B e C nas justificativas).
     A ordem fica salva no estado, para "Continuar partida" manter as letras. */
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function placeCorrect(n, correct, target) {
    const rest = shuffle(Array.from({ length: n }, (_, i) => i).filter((i) => i !== correct));
    rest.splice(target, 0, correct);
    return rest;
  }
  function balancedTargets(count, slots) {
    let out = [];
    while (out.length < count) out = out.concat(shuffle(Array.from({ length: slots }, (_, i) => i)));
    return out.slice(0, count);
  }
  function buildPerms() {
    const perms = {};
    const qs = STEP_IDS.filter((id) => D.steps[id].type !== "decision");
    const qt = balancedTargets(qs.length, 4);
    qs.forEach((id, n) => { const st = D.steps[id]; perms[id] = placeCorrect(st.options.length, st.correct, qt[n]); });
    const ds = STEP_IDS.filter((id) => D.steps[id].type === "decision");
    const jt = balancedTargets(ds.length, 3);
    ds.forEach((id, n) => { const J = D.steps[id].just; perms[id + ":j"] = placeCorrect(J.options.length, J.correct, jt[n]); });
    return perms;
  }
  function order(key, n) {
    const p = S && S.perm && S.perm[key];
    return p && p.length === n ? p : Array.from({ length: n }, (_, i) => i);
  }
  const letterOf = (key, n, orig) => LET[order(key, n).indexOf(orig)];
  function save() { if (S) store.set(SAVE, S); }
  function loadSave() {
    const s = store.get(SAVE);
    if (s && s.v === 1 && FLOW[s.pos] && Array.isArray(s.teams) && s.teams.length) return s;
    return null;
  }
  const meterVal = (k) => (S ? Math.min(100, Math.round((S.raw[k] / MAX[k]) * 100)) : 0);
  const charById = (id) => D.characters.find((c) => c.id === id);

  /* ---------- elementos ---------- */
  const screen = $("#screen"), hud = $("#hud"), stageWrap = $("#stageWrap"), stageCap = $("#stageCap");
  const modal = $("#modal"), modalBody = $("#modalBody"), wipe = $("#wipe");

  /* ---------- utilidades de interface ---------- */
  const icon = (name, cls) => `<img class="px ${cls || ""}" src="${PX.iconURL(name, 4)}" alt="">`;
  function setStage(scene, mode) {
    PX.setScene(scene, S ? S.character : ui.picked);
    stageWrap.className = "stage " + (mode || "banner");
    stageCap.textContent = PX.sceneLabel(scene);
  }
  function transition(render) {
    stopTimer();
    if (PX.reduced) { render(); afterRender(); return; }
    wipe.classList.remove("out"); void wipe.offsetWidth; wipe.classList.add("in");
    setTimeout(() => {
      render(); afterRender();
      wipe.classList.remove("in"); void wipe.offsetWidth; wipe.classList.add("out");
      setTimeout(() => wipe.classList.remove("out"), 420);
    }, 300);
  }
  function afterRender() {
    $$("canvas[data-portrait]", screen).forEach((cv) => PX.attachPortrait(cv, cv.dataset.portrait));
    window.scrollTo({ top: 0 });
    try { screen.focus({ preventScroll: true }); } catch (e) { screen.focus(); }
  }
  function paint(html) { screen.innerHTML = html; }
  function rerender(fn) { stopTimer(); fn(); $$("canvas[data-portrait]", screen).forEach((cv) => PX.attachPortrait(cv, cv.dataset.portrait)); }

  function applySettings() {
    document.documentElement.classList.toggle("projector", !!settings.projector);
    AU.setSfx(settings.sfx);
    $$("[data-toggle]").forEach((b) => b.setAttribute("aria-pressed", String(!!settings[b.dataset.toggle])));
    $$("[data-timer]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.timer) === settings.timer)));
  }
  function toggleSetting(name) {
    settings[name] = !settings[name];
    if (name === "music") AU.setMusic(settings.music);
    store.set(SETK, settings); applySettings();
  }
  function fullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    } catch (e) { /* tela cheia indisponível */ }
  }

  /* ---------- HUD ---------- */
  function meterHTML(m, v) {
    return `<div class="meter m-${m.k}" data-meter="${m.k}">${icon(m.icon)}<div><span class="m-label">${m.label}</span><div class="m-bar"><i style="width:${v}%"></i></div></div><b class="m-val">${v}</b></div>`;
  }
  function updateHud() {
    if (!S) { hud.hidden = true; return; }
    hud.hidden = false;
    const f = FLOW[S.pos], ph = f.p != null ? D.phases[f.p] : null;
    $("#hudPhase").textContent = ph ? `Fase ${ph.n} de 5 · ${ph.title.charAt(0) + ph.title.slice(1).toLowerCase()}` : "Jornada concluída";
    const t = S.teams[S.turn];
    $("#hudTurn").innerHTML = S.teams.length > 1 ? `<i style="--c:${t.color}"></i>Vez de <b style="color:${t.color}">${esc(t.name)}</b>` : `<i style="--c:${t.color}"></i>${esc(t.name)} · ${t.pts} pts`;
    const vals = METERS.map((m) => meterVal(m.k));
    const meters = $("#meters");
    meters.innerHTML = METERS.map((m, i) => meterHTML(m, vals[i])).join("");
    if (ui.lastMeters) METERS.forEach((m, i) => { if (vals[i] > ui.lastMeters[i]) { const el = $(`[data-meter="${m.k}"]`, meters); if (el) el.classList.add("bump"); } });
    ui.lastMeters = vals;
  }

  /* ---------- conquistas ---------- */
  function checkAchievements() {
    if (!S) return;
    const cond = { coroa: S.correct >= 1, conhecedor: S.correct >= 5, cidade: S.decisions >= 3, lenda: !!S.done, leitor: S.docs >= 4, juizo: S.just >= 3 };
    let delay = 450;
    D.achievements.forEach((a) => {
      if (cond[a.id] && S.ach.indexOf(a.id) < 0) { S.ach.push(a.id); setTimeout(() => toast(a), delay); delay += 900; }
    });
  }
  function toast(a) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${icon(a.icon)}<div><small>Conquista desbloqueada</small><b>${esc(a.name)}</b><span>${esc(a.desc)}</span></div>`;
    $("#toasts").appendChild(el);
    AU.play("achieve");
    PX.burst(window.innerWidth - 120, 70, "gold", 50);
    setTimeout(() => el.remove(), 5000);
  }
  function badgesHTML() {
    return `<div class="badges">${D.achievements.map((a) => {
      const on = S && S.ach.indexOf(a.id) >= 0;
      return `<div class="badge ${on ? "" : "locked"}">${icon(a.icon)}<div><b>${esc(a.name)}</b><span>${on ? esc(a.desc) : "Bloqueada · " + esc(a.desc)}</span></div></div>`;
    }).join("")}</div>`;
  }

  /* ---------- placar ---------- */
  function scoreboardHTML() {
    const max = Math.max(10, ...S.teams.map((t) => t.pts));
    const order = S.teams.map((t, i) => ({ t, i })).sort((a, b) => b.t.pts - a.t.pts);
    return `<div class="score">${order.map(({ t, i }) => `
      <div class="score-row ${i === S.turn && S.teams.length > 1 ? "now" : ""}" style="--c:${t.color}">
        <span class="sw"></span>
        <span class="nm">${esc(t.name)}<small>${t.ok} acertos em ${t.tot} questões${i === S.turn && S.teams.length > 1 && !S.done ? " · joga agora" : ""}</small></span>
        <span class="pt">${t.pts}</span>
        <span class="bar"><i style="width:${Math.round((t.pts / max) * 100)}%"></i></span>
      </div>`).join("")}</div>`;
  }
  function turnChip(locked) {
    const t = S.teams[S.turn];
    if (S.teams.length === 1) return `<span class="turn" style="--c:${t.color}"><i></i><b>${esc(t.name)}</b></span>`;
    return `<span class="turn" style="--c:${t.color}"><i></i>Vez de <b>${esc(t.name)}</b>${locked ? "" : `<button type="button" class="swap" data-go="turn-swap" title="Passar a vez para a próxima equipe">Passar a vez</button>`}</span>`;
  }

  /* =========================================================
     TELAS
     ========================================================= */
  function renderTitle() {
    ui.screen = "title"; S = null; hud.hidden = true;
    setStage("olimpia", "hero");
    const sv = loadSave();
    let svInfo = "";
    if (sv) {
      const f = FLOW[sv.pos], ph = f.p != null ? D.phases[f.p] : null, ch = charById(sv.character);
      svInfo = `<span class="save-info">${ph ? "Fase " + ph.n : "Final"} · ${esc(ch ? ch.name : "")} · ${sv.teams.length} ${sv.teams.length > 1 ? "equipes" : "equipe"}</span>`;
    }
    paint(`
      <section class="box title-card">
        <p class="eyebrow">Os Jogos Olímpicos na Grécia Antiga</p>
        <h1 class="logo">ENTRE A VITÓRIA<span class="amp">E A</span>GLÓRIA</h1>
        <p class="tagline">Uma jornada pelo esporte, prestígio e poder na Grécia Antiga.</p>
        <div class="menu">
          <button type="button" class="btn gold big" data-primary data-go="newgame">▶ Nova partida</button>
          ${sv ? `<button type="button" class="btn" data-go="continue">Continuar partida ${svInfo}</button>` : ""}
          <button type="button" class="btn ghost" data-go="sources">Conheça as fontes</button>
        </div>
        <div class="quick">
          <button type="button" class="toggle" data-toggle="projector">Modo projetor</button>
          <button type="button" class="toggle" data-toggle="sfx">Efeitos sonoros</button>
          <button type="button" class="toggle" data-toggle="music">Trilha sonora</button>
          <button type="button" class="hud-btn" data-go="settings">Cronômetro e atalhos</button>
        </div>
        <p class="press">PRESSIONE ENTER</p>
        <p class="hint">Feito para projetar: um computador, a turma dividida em equipes, sem login e sem celular.</p>
      </section>`);
    applySettings();
  }

  function renderNarrative() {
    ui.screen = "narrative"; hud.hidden = true;
    const sl = D.narrative[ui.narr];
    setStage(sl.scene, "hero");
    paint(`
      <section class="box dialog">
        <div class="dialog-head">
          <div class="dots">${D.narrative.map((_, i) => `<i class="${i <= ui.narr ? "on" : ""}"></i>`).join("")}</div>
          <button type="button" class="linkish" data-go="narr-skip">Pular prólogo</button>
        </div>
        <p class="eyebrow">Prólogo · ${ui.narr + 1} de ${D.narrative.length}</p>
        <p class="type" id="typeTarget"></p>
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="narr-next">Continuar ▶</button></div>
      </section>`);
    typeText($("#typeTarget"), sl.text);
  }
  let typeIv = null;
  function typeText(el, text, done) {
    clearInterval(typeIv);
    if (PX.reduced) { el.textContent = text; if (done) done(); return; }
    let i = 0; el.textContent = ""; el.classList.add("typing"); el.dataset.typing = "1";
    typeIv = setInterval(() => {
      i += 2; el.textContent = text.slice(0, i);
      if (i % 6 === 0) AU.play("type");
      if (i >= text.length) { clearInterval(typeIv); el.classList.remove("typing"); delete el.dataset.typing; if (done) done(); }
    }, 24);
    el.dataset.full = text;
  }
  function finishTyping(el) {
    if (el && el.dataset.typing) { clearInterval(typeIv); el.textContent = el.dataset.full; el.classList.remove("typing"); delete el.dataset.typing; return true; }
    return false;
  }

  function renderTeams() {
    ui.screen = "teams"; hud.hidden = true;
    setStage("estadio", "banner");
    const n = ui.teamCount;
    paint(`
      <section class="box">
        <p class="eyebrow">Preparação · equipes</p>
        <h2 class="h-display">Reúna as equipes</h2>
        <p>Um integrante controla o computador e a turma participa em equipes. A vez passa automaticamente para a próxima equipe a cada desafio; o apresentador também pode passar a vez manualmente.</p>
        <div class="seg" role="group" aria-label="Número de equipes">
          ${[1, 2, 3, 4].map((k) => `<button type="button" class="btn" data-go="team-count" data-n="${k}" aria-pressed="${k === n}">${k === 1 ? "Individual" : k + " equipes"}</button>`).join("")}
        </div>
        <div class="team-inputs">
          ${Array.from({ length: n }, (_, i) => `
            <label class="team-input" for="team-${i}"><span class="sw" style="--c:${TEAM_PRESETS[i].color}"></span>
              <input id="team-${i}" maxlength="20" value="${esc(ui.teamNames[i] || TEAM_PRESETS[i].name)}" aria-label="Nome da equipe ${i + 1}"></label>`).join("")}
        </div>
        <p class="note">Os nomes de cidades são apenas rótulos de equipe: os atletas antigos não competiam como seleções. Você pode trocá-los à vontade.</p>
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="teams-confirm">Confirmar equipes ▶</button></div>
      </section>`);
  }
  function readTeamNames() { $$(".team-input input").forEach((inp, i) => { ui.teamNames[i] = inp.value.trim() || TEAM_PRESETS[i].name; }); }

  function renderCharacters() {
    ui.screen = "characters"; hud.hidden = true;
    setStage("olimpia", "banner"); PX.setHero(ui.picked);
    const ch = ui.picked ? charById(ui.picked) : null;
    paint(`
      <section class="box">
        <p class="eyebrow">Preparação · guia histórico</p>
        <h2 class="h-display">Escolha seu personagem</h2>
        <p>Cada figura histórica acompanha a jornada com notas baseadas nas fontes e ilumina um aspecto diferente da relação entre esporte e prestígio.</p>
        <div class="chars">
          ${D.characters.map((c) => `
            <button type="button" class="char-card ${ui.picked === c.id ? "sel" : ""}" data-go="char-pick" data-id="${c.id}" aria-pressed="${ui.picked === c.id}">
              <canvas class="portrait" data-portrait="${c.id}" width="40" height="40" aria-hidden="true"></canvas>
              <div><b>${esc(c.name.toUpperCase())}</b><span class="meta">${esc(c.city)} · ${esc(c.era)}</span><span class="theme">${esc(c.theme)}</span></div>
            </button>`).join("")}
        </div>
        ${ch ? `
          <div class="inset ficha">
            <canvas class="portrait" data-portrait="${ch.id}" width="40" height="40" aria-hidden="true"></canvas>
            <div>
              <h3>Ficha · ${esc(ch.name)} de ${esc(ch.city)}</h3>
              <p><b>${esc(ch.role)}</b> · ${esc(ch.era)}</p>
              <p>${esc(ch.bio)}</p>
              <ul class="ticks">${ch.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
              <p class="src">Fontes: ${esc(ch.sources)}</p>
            </div>
          </div>` : `<p class="note">Selecione um personagem para ver a ficha completa.</p>`}
        <div class="notice"><b>Adaptação lúdica.</b> Os personagens são históricos, mas a escolha é um recurso do jogo. Não há diálogos nem encontros inventados: as notas de cada fase se apoiam nas fontes citadas.</div>
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="char-confirm" ${ch ? "" : "disabled"}>Entrar em Olímpia ▶</button></div>
      </section>`);
  }

  function guideNote(pi) {
    const ch = charById(S.character); if (!ch) return "";
    return `<aside class="guide"><canvas class="portrait sm" data-portrait="${ch.id}" width="40" height="40" aria-hidden="true"></canvas>
      <div><p class="eyebrow">Olhar do guia · ${esc(ch.name)}</p><p>${esc(ch.notes[pi])}</p><p class="cap">Nota histórica baseada nas fontes, não fala do personagem.</p></div></aside>`;
  }

  function renderFlow() {
    const f = FLOW[S.pos];
    ui.screen = "flow";
    if (f.k === "phase") renderPhase(f.p);
    else if (f.k === "history") renderHistory();
    else if (f.k === "step") renderStep(f.id, true);
    else if (f.k === "phaseEnd") renderPhaseEnd(f.p);
    else if (f.k === "results") renderResults();
    else renderReflection();
    updateHud();
  }

  function renderPhase(pi) {
    const ph = D.phases[pi];
    setStage(ph.scene, "hero");
    AU.play("phase");
    paint(`
      <section class="box">
        <div class="band"></div>
        <p class="phase-num">FASE ${ph.n}</p>
        <h2 class="h-display big">${esc(ph.title)}</h2>
        <p class="phase-sub">${esc(ph.sub)}</p>
        <div class="phase-intro">${ph.intro.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <h3>Nesta fase</h3>
        <ul class="ticks">${ph.learn.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        ${guideNote(pi)}
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="flow-next">${pi === 0 ? "Conhecer Olímpia ▶" : "Começar fase ▶"}</button></div>
      </section>`);
  }

  function renderHistory() {
    setStage("olimpia", "banner");
    paint(`
      <section class="box">
        <p class="eyebrow">Introdução histórica</p>
        <h2 class="h-display">Olímpia em seis pontos</h2>
        <div class="facts">${D.history.map((h) => `<article class="fact">${icon(h.icon)}<h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></article>`).join("")}</div>
        <div class="notice"><b>Não confunda com as Olimpíadas modernas.</b> Os Jogos antigos eram um festival religioso; não havia medalhas, recordes nem seleções nacionais. A lista das adaptações feitas neste jogo está em “Conheça as fontes”.</div>
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="flow-next">Ao primeiro desafio ▶</button></div>
      </section>`);
  }

  function docHTML(d) {
    return `<div class="doc">${icon("scroll")}<span class="doc-tag">Fonte</span><h4>${esc(d.label)}</h4><p class="kind">${esc(d.kind)}</p><p class="txt">${esc(d.text)}</p><p class="doc-note">Paráfrase do grupo, não citação literal.</p></div>`;
  }
  function gainsHTML(g, extra) {
    const parts = METERS.filter((m) => g[m.k]).map((m) => `<span class="gain g-${m.k}">+${g[m.k]} ${m.label.toLowerCase()}</span>`);
    return `<div class="gains">${extra ? `<span class="gain" style="--gc:var(--gold-hi)">${extra}</span>` : ""}${parts.join("")}</div>`;
  }

  function renderStep(id, fresh) {
    const st = D.steps[id], res = S.results[id], f = FLOW[S.pos];
    if (fresh) setStage(D.phases[f.p].scene, "banner");
    const idx = STEP_IDS.indexOf(id) + 1;
    const complete = st.type === "decision" ? !!(res && res.j != null) : !!res;
    let body = "";
    const head = `
      <div class="step-head">
        <span class="chip t-${st.type}">${TYPE_LABEL[st.type]}</span>
        <span class="step-count">Desafio ${idx} de ${STEP_IDS.length}</span>
        ${turnChip(!!res)}
      </div>
      <h2 class="step-title">${esc(st.title)}</h2>
      ${st.doc ? docHTML(st.doc) : ""}
      ${st.context ? `<p class="context">${esc(st.context)}</p>` : ""}
      ${st.list ? `<ul class="ticks situations">${st.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
      <p class="q">${esc(st.q)}</p>`;

    if (st.type !== "decision") {
      const useTimer = !res && settings.timer > 0;
      body = `${useTimer ? `<div class="timer" id="timer"><div class="timer-bar"><i style="width:100%"></i></div><button type="button" class="timer-btn" data-go="timer-toggle" aria-label="Pausar ou retomar o cronômetro">${settings.timer}s</button></div>` : ""}
        <div class="opts">${order(id, st.options.length).map((i, pos) => {
          let cls = "";
          if (res) cls = i === st.correct ? "ok" : (i === res.answer ? "bad" : "dim");
          return `<button type="button" class="opt ${cls}" data-answer="${i}" data-key="${pos + 1}" ${res ? "disabled" : ""}><span class="letter">${LET[pos]}</span><span class="txt">${esc(st.options[i])}</span></button>`;
        }).join("")}</div>
        <div id="feedback" aria-live="polite">${res ? questionFeedback(id, st, res) : ""}</div>`;
      paint(`<section class="box step">${head}${body}</section>`);
      if (useTimer) startTimer(id);
    } else {
      const chosen = res ? res.choice : null;
      body = `<div class="choices">${st.options.map((o, i) => `
          <button type="button" class="choice ${chosen === i ? "sel" : (chosen != null ? "off" : "")}" data-choose="${i}" data-key="${i + 1}" ${res ? "disabled" : ""}>
            ${icon(o.icon)}<span class="k">${i + 1}</span><b>${esc(o.label)}</b><span>${esc(o.desc)}</span></button>`).join("")}</div>`;
      if (res) {
        const o = st.options[chosen], team = S.teams[res.team];
        const others = st.options.map((x, i) => i === chosen ? "" : `<p><b>${esc(x.label)}.</b> ${esc(x.possib)} <em>Limite:</em> ${esc(x.limits)}</p>`).join("");
        body += `
          <div class="reveal" id="reveal">
            <h3>${esc(team.name)} escolheu: ${esc(o.label)}</h3>
            ${gainsHTML(o.gain, "+5 pontos")}
            <div class="pl-grid">
              <div class="pl possib"><h4>Possibilidades históricas</h4><p>${esc(o.possib)}</p></div>
              <div class="pl limits"><h4>Limites</h4><p>${esc(o.limits)}</p></div>
            </div>
            <details class="others"><summary>Ver as outras vias, também plausíveis</summary>${others}</details>
          </div>
          <div class="justify">
            <p class="eyebrow">Justificativa · vale +10 pontos</p>
            <p class="q small">${esc(st.just.q)}</p>
            <div class="opts">${order(id + ":j", st.just.options.length).map((j, pos) => {
              let cls = "";
              if (res.j != null) cls = j === st.just.correct ? "ok" : (j === res.j ? "bad" : "dim");
              return `<button type="button" class="opt ${cls}" data-justify="${j}" data-key="${pos + 1}" ${res.j != null ? "disabled" : ""}><span class="letter">${LET[pos]}</span><span class="txt">${esc(st.just.options[j])}</span></button>`;
            }).join("")}</div>
            <div id="feedback" aria-live="polite">${res.j != null ? justFeedback(id, st, res) : ""}</div>
          </div>`;
      }
      paint(`<section class="box step">${head}${body}</section>`);
    }
    if (complete) { const c = $("#continueBtn"); if (c && !fresh) c.focus({ preventScroll: true }); }
  }

  function questionFeedback(id, st, res) {
    const ok = res.ok, team = S.teams[res.team], L = (orig) => letterOf(id, st.options.length, orig);
    const title = ok ? "Interpretação correta!" : (res.answer < 0 ? "Tempo esgotado!" : "Não foi dessa vez");
    const last = S.pos + 1 < FLOW.length && FLOW[S.pos + 1].k === "phaseEnd";
    return `<div class="fb ${ok ? "is-ok" : "is-bad"}">
      <div class="fb-head">${icon(ok ? "wreath" : "scroll")}<b>${title}</b><span class="fb-pts">${ok ? `+${st.pts} pontos para ${esc(team.name)}` : `Sem pontos para ${esc(team.name)} nesta rodada`}</span></div>
      ${!ok && res.answer >= 0 ? `<p class="wrong-note"><b>Sobre a alternativa ${L(res.answer)}:</b> ${esc(st.fb[res.answer])}</p>` : ""}
      <p class="fb-label">Explicação histórica · resposta ${L(st.correct)}</p>
      <p>${esc(st.why)}</p>
      ${ok ? gainsHTML(st.gain) : ""}
      <p class="fb-src">Apoio: ${esc(st.source)}</p>
      <div class="row end"><button type="button" class="btn gold" id="continueBtn" data-primary data-go="flow-next">${last ? "Concluir fase ▶" : "Próximo desafio ▶"}</button></div>
    </div>`;
  }
  function justFeedback(id, st, res) {
    const ok = res.jok, team = S.teams[res.team], J = st.just, L = (orig) => letterOf(id + ":j", J.options.length, orig);
    return `<div class="fb ${ok ? "is-ok" : "is-bad"}">
      <div class="fb-head">${icon(ok ? "scales" : "scroll")}<b>${ok ? "Justificativa bem fundamentada!" : "Justificativa frágil"}</b><span class="fb-pts">${ok ? `+10 pontos para ${esc(team.name)}` : "Sem pontos de justificativa"}</span></div>
      ${!ok ? `<p class="wrong-note"><b>Sobre a alternativa ${L(res.j)}:</b> ${esc(J.fb[res.j])}</p>` : ""}
      <p class="fb-label">Explicação histórica · justificativa ${L(J.correct)}</p>
      <p>${esc(J.why)}</p>
      ${ok ? gainsHTML(J.gain) : ""}
      <div class="row end"><button type="button" class="btn gold" id="continueBtn" data-primary data-go="flow-next">Continuar ▶</button></div>
    </div>`;
  }

  function addGain(g) { ["esp", "soc", "cid"].forEach((k) => { S.raw[k] += g[k] || 0; }); }
  function burstAt(el, kind) { if (!el) return; const r = el.getBoundingClientRect(); PX.burst(r.left + r.width / 2, r.top + r.height / 2, kind, 46); }

  function answerQuestion(i) {
    const f = FLOW[S.pos]; if (f.k !== "step") return;
    const id = f.id, st = D.steps[id];
    if (S.results[id] || st.type === "decision") return;
    stopTimer();
    const team = S.teams[S.turn], ok = i === st.correct;
    const btn = i >= 0 ? $(`[data-answer="${i}"]`) : null;
    team.tot++;
    if (ok) { team.pts += st.pts; team.ok++; S.correct++; addGain(st.gain); if (st.type === "document") S.docs++; }
    S.results[id] = { answer: i, ok, team: S.turn };
    AU.play(ok ? "correct" : (i < 0 ? "timeout" : "wrong"));
    if (ok) { burstAt(btn, "leaf"); burstAt(btn, "gold"); }
    checkAchievements(); save();
    rerender(() => renderStep(id, false)); updateHud();
    const fb = $("#feedback"); if (fb) fb.scrollIntoView({ behavior: PX.reduced ? "auto" : "smooth", block: "start" });
  }
  function chooseOption(i) {
    const f = FLOW[S.pos]; if (f.k !== "step") return;
    const id = f.id, st = D.steps[id];
    if (st.type !== "decision" || S.results[id]) return;
    const team = S.teams[S.turn];
    team.pts += 5; addGain(st.options[i].gain);
    S.results[id] = { choice: i, team: S.turn, j: null, jok: false };
    AU.play("select"); burstAt($(`[data-choose="${i}"]`), "gold");
    save(); rerender(() => renderStep(id, false)); updateHud();
    const rv = $("#reveal"); if (rv) rv.scrollIntoView({ behavior: PX.reduced ? "auto" : "smooth", block: "start" });
  }
  function justify(j) {
    const f = FLOW[S.pos]; if (f.k !== "step") return;
    const id = f.id, st = D.steps[id], res = S.results[id];
    if (!res || res.j != null) return;
    const ok = j === st.just.correct, team = S.teams[res.team];
    res.j = j; res.jok = ok; S.decisions++;
    if (ok) { team.pts += 10; S.just++; addGain(st.just.gain); }
    AU.play(ok ? "correct" : "wrong");
    if (ok) burstAt($(`[data-justify="${j}"]`), "leaf");
    checkAchievements(); save();
    rerender(() => renderStep(id, false)); updateHud();
    const fb = $("#feedback"); if (fb) fb.scrollIntoView({ behavior: PX.reduced ? "auto" : "smooth", block: "start" });
  }

  /* ---------- cronômetro ---------- */
  function startTimer(id) {
    stopTimer();
    timerState = { id, total: settings.timer, left: settings.timer, paused: false };
    timerState.iv = setInterval(() => {
      if (!timerState || timerState.paused) return;
      timerState.left--;
      const el = $("#timer");
      if (!el) { stopTimer(); return; }
      $(".timer-bar i", el).style.width = Math.max(0, (timerState.left / timerState.total) * 100) + "%";
      $(".timer-btn", el).textContent = Math.max(0, timerState.left) + "s";
      el.classList.toggle("low", timerState.left <= 5);
      if (timerState.left > 0 && timerState.left <= 5) AU.play("tick");
      if (timerState.left <= 0) { stopTimer(); answerQuestion(-1); }
    }, 1000);
  }
  function stopTimer() { if (timerState) { clearInterval(timerState.iv); timerState = null; } }
  function toggleTimer() {
    if (!timerState) return;
    timerState.paused = !timerState.paused;
    const b = $(".timer-btn"); if (b) b.textContent = timerState.paused ? "Pausado" : timerState.left + "s";
  }

  function renderPhaseEnd(pi) {
    const ph = D.phases[pi], last = pi === D.phases.length - 1;
    setStage(ph.scene, "banner");
    AU.play("phase");
    paint(`
      <section class="box">
        <div class="band"></div>
        <p class="eyebrow">Fase ${ph.n} concluída</p>
        <h2 class="h-display">${esc(ph.title)}</h2>
        <div class="two-col">
          <div><h3>O que esta fase mostrou</h3><ul class="ticks takeaways">${ph.summary.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
          <div><h3>Placar das equipes</h3>${scoreboardHTML()}</div>
        </div>
        <h3>Conquistas</h3>
        ${badgesHTML()}
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="flow-next">${last ? "Ver resultado final ▶" : "Próxima fase ▶"}</button></div>
      </section>`);
  }

  function rankTitle(avg) {
    if (avg >= 85) return "Glória imortal";
    if (avg >= 65) return "Fama pan-helênica";
    if (avg >= 40) return "Honra cívica";
    return "Primeiros passos em Olímpia";
  }
  function renderResults() {
    setStage("celebracao", "hero");
    const vals = METERS.map((m) => meterVal(m.k)), avg = Math.round(vals.reduce((a, b) => a + b, 0) / 3);
    const ch = charById(S.character);
    const order = S.teams.map((t) => t).sort((a, b) => b.pts - a.pts);
    let place = 0, prev = null;
    const placed = order.map((t, i) => { if (t.pts !== prev) { place = i + 1; prev = t.pts; } return { t, place }; });
    const heights = { 1: 120, 2: 88, 3: 64, 4: 48 };
    const podiumOrder = placed.length >= 3 ? [placed[1], placed[0], placed[2]].concat(placed.slice(3)) : placed;
    paint(`
      <section class="box">
        <div class="band"></div>
        <p class="eyebrow">Resultado final</p>
        <h2 class="h-display big">${rankTitle(avg)}</h2>
        <p>Guiada por ${esc(ch ? ch.name : "")}, a turma acertou <b>${S.correct} de ${N_QUESTIONS}</b> questões interpretativas e concluiu <b>${S.decisions} de 3</b> decisões estratégicas, com <b>${S.just}</b> justificativas bem fundamentadas.</p>
        <h3>${S.teams.length > 1 ? "Placar das equipes" : "Pontuação"}</h3>
        <div class="podium">${podiumOrder.map(({ t, place }) => `
          <div class="pod" style="--c:${t.color}">
            <span class="nm">${esc(t.name)}</span><span class="pt">${t.pts} pts · ${t.ok}/${t.tot}</span>
            <div class="blk" style="height:${heights[place] || 40}px">${place}º</div>
          </div>`).join("")}</div>
        <h3>Indicadores da jornada</h3>
        <div class="final-meters">${METERS.map((m, i) => `<div class="fm">${meterHTML(m, vals[i])}<p>${m.desc}</p></div>`).join("")}</div>
        <p class="note">Os indicadores (0 a 100) são uma abstração didática do jogo, não uma medida histórica real.</p>
        <h3>Conquistas</h3>
        ${badgesHTML()}
        <div class="row end"><button type="button" class="btn gold" data-primary data-go="flow-next">Reflexão histórica ▶</button></div>
      </section>`);
    setTimeout(() => { PX.burst(window.innerWidth / 2, window.innerHeight * 0.3, "gold", 70); PX.burst(window.innerWidth / 2, window.innerHeight * 0.3, "leaf", 50); }, 450);
  }

  function renderReflection() {
    setStage("atenas", "banner");
    const R = D.reflection;
    paint(`
      <section class="box reflection">
        <p class="eyebrow">Reflexão histórica · problema central da pesquisa</p>
        <h2 class="h-display">${esc(R.problem)}</h2>
        ${R.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        <div class="inset">
          <h3 style="margin-top:0">Adaptações feitas pelo jogo</h3>
          <ul class="ticks">${D.adaptations.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        </div>
        <blockquote class="closing" id="closing" aria-label="${esc(R.closing)}"></blockquote>
        <div class="row">
          <button type="button" class="btn gold" data-go="sources">Conheça as fontes</button>
          <button type="button" class="btn" data-go="restart-same">Jogar de novo · mesmas equipes</button>
          <button type="button" class="btn ghost" data-go="restart-new">Nova partida · novas equipes</button>
        </div>
      </section>`);
    setTimeout(() => {
      const el = $("#closing"); if (!el) return;
      typeText(el, R.closing, () => { PX.burst(window.innerWidth / 2, el.getBoundingClientRect().top + 30, "leaf", 60); AU.play("achieve"); });
    }, 500);
  }

  /* ---------- modais ---------- */
  let lastFocus = null;
  function openModal(html) {
    lastFocus = document.activeElement;
    modalBody.innerHTML = html; modal.hidden = false; applySettings();
    const first = $("button, [href], input, select, summary", modalBody) || $(".modal-x");
    if (first) first.focus();
  }
  function closeModal() { modal.hidden = true; modalBody.innerHTML = ""; if (lastFocus && lastFocus.isConnected) lastFocus.focus(); }

  function openSources() {
    const S0 = D.sources;
    openModal(`
      <p class="eyebrow">Bibliografia e fontes</p>
      <h2 class="h-display" id="modalTitle">Conheça as fontes</h2>
      <p>O jogo diferencia <b>fontes antigas</b> (textos e inscrições produzidos na Antiguidade) de <b>interpretações historiográficas modernas</b>. Os trechos citados no jogo são paráfrases do grupo.</p>
      <h3>Fontes antigas principais</h3>
      <div class="src-grid">${S0.ancient.map((s) => `
        <article class="src-card"><span class="tag ant">Fonte antiga</span><h4>${esc(s.author)} · ${esc(s.work)}</h4><span class="when">${esc(s.date)}</span>
          <p>${esc(s.about)}</p><p><b>No jogo:</b> ${esc(s.use)}</p><p><b>Cuidado:</b> ${esc(s.care)}</p><p class="ref">${esc(s.ref)}</p></article>`).join("")}</div>
      <h3>Fontes complementares</h3>
      <div class="src-grid">${S0.extra.map((s) => `<article class="src-card"><span class="tag cmp">Fonte antiga · complementar</span><h4>${esc(s.author)}</h4><span class="when">${esc(s.work)}</span><p>${esc(s.about)}</p></article>`).join("")}</div>
      <h3>Historiografia moderna</h3>
      <div class="src-grid">${S0.modern.map((s) => `<article class="src-card"><span class="tag mod">Interpretação moderna</span><p style="margin-top:0">${esc(s.ref)}</p><p class="muted">${esc(s.about)}</p></article>`).join("")}</div>
      <h3>Adaptações feitas pelo jogo</h3>
      <ul class="ticks">${D.adaptations.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      <p class="note" style="margin-top:1rem">Interpretações discutíveis estão sinalizadas no próprio jogo: divergências entre Tucídides e Isócrates sobre as colocações de 416 a.C., a leitura de Xenofonte sobre Cinisca, e relatos tardios como os de Pausânias, Plutarco e Diodoro.</p>`);
  }
  function openScore() {
    if (!S) { openSources(); return; }
    openModal(`
      <p class="eyebrow">Placar ao vivo</p>
      <h2 class="h-display" id="modalTitle">Placar das equipes</h2>
      ${scoreboardHTML()}
      <h3>Indicadores da jornada</h3>
      <div class="final-meters">${METERS.map((m) => `<div class="fm">${meterHTML(m, meterVal(m.k))}<p>${m.desc}</p></div>`).join("")}</div>
      <p class="note">Pontos de equipe: +10 por questão correta (+20 no desafio final), +5 por decisão, +10 por justificativa bem fundamentada.</p>
      <h3>Conquistas</h3>
      ${badgesHTML()}`);
  }
  function openSettings() {
    openModal(`
      <p class="eyebrow">Controles do apresentador</p>
      <h2 class="h-display" id="modalTitle">Opções</h2>
      <div class="setting"><span class="lbl">Apresentação</span>
        <button type="button" class="toggle" data-toggle="projector">Modo projetor</button>
        <button type="button" class="btn ghost" data-go="fullscreen">Tela cheia</button></div>
      <div class="setting"><span class="lbl">Áudio</span>
        <button type="button" class="toggle" data-toggle="sfx">Efeitos sonoros</button>
        <button type="button" class="toggle" data-toggle="music">Trilha sonora</button></div>
      <div class="setting"><span class="lbl">Cronômetro</span>
        ${[0, 30, 60, 90].map((s) => `<button type="button" class="toggle" data-go="set-timer" data-timer="${s}">${s ? s + " s" : "Desligado"}</button>`).join("")}</div>
      <p class="note">O cronômetro vale para as questões e documentos. Clique no tempo para pausar durante o debate. Se o tempo acabar, a explicação aparece sem pontos.</p>
      <h3>Atalhos de teclado</h3>
      <div class="kbd">
        <kbd>1–4 / A–D</kbd><span>Escolher alternativa</span>
        <kbd>Enter</kbd><span>Continuar / confirmar</span>
        <kbd>P</kbd><span>Modo projetor (textos e botões maiores)</span>
        <kbd>F</kbd><span>Tela cheia</span>
        <kbd>S</kbd><span>Abrir o placar</span>
        <kbd>M</kbd><span>Ligar ou desligar efeitos sonoros</span>
        <kbd>T</kbd><span>Pausar o cronômetro</span>
        <kbd>H</kbd><span>Abrir estas opções</span>
        <kbd>Esc</kbd><span>Fechar janela</span>
      </div>
      <p class="note" style="margin-top:1rem">O progresso é salvo neste navegador a cada desafio. Use “Continuar partida” na tela inicial para retomar.</p>`);
  }
  function openMenu(confirmKey) {
    const C = {
      "restart-same": "Reiniciar a partida com as mesmas equipes e o mesmo personagem? A pontuação atual será apagada.",
      "restart-new": "Começar uma nova partida com novas equipes? A partida atual será apagada.",
      "home": "Voltar à tela inicial? O progresso fica salvo e pode ser retomado em “Continuar partida”."
    };
    if (confirmKey) {
      openModal(`<p class="eyebrow">Confirmação</p><h2 class="h-display" id="modalTitle">Tem certeza?</h2><p>${C[confirmKey]}</p>
        <div class="row"><button type="button" class="btn terra" data-go="${confirmKey}-ok">Sim, continuar</button><button type="button" class="btn ghost" data-go="modal-close">Cancelar</button></div>`);
      return;
    }
    openModal(`
      <p class="eyebrow">Menu da partida</p>
      <h2 class="h-display" id="modalTitle">Menu</h2>
      <div class="menu" style="margin:0;max-width:none">
        <button type="button" class="btn" data-go="score">Placar e conquistas</button>
        <button type="button" class="btn" data-go="sources">Conheça as fontes</button>
        <button type="button" class="btn" data-go="settings">Opções e atalhos</button>
        ${S ? `<button type="button" class="btn ghost" data-go="ask-restart-same">Reiniciar · mesmas equipes</button>
        <button type="button" class="btn ghost" data-go="ask-restart-new">Nova partida · novas equipes</button>
        <button type="button" class="btn ghost" data-go="ask-home">Voltar à tela inicial</button>` : ""}
      </div>`);
  }

  /* ---------- navegação ---------- */
  function advance() {
    if (!S) return;
    const f = FLOW[S.pos];
    if (f.k === "step") {
      const st = D.steps[f.id], res = S.results[f.id];
      const done = st.type === "decision" ? res && res.j != null : !!res;
      if (!done) return;
      S.turn = (S.turn + 1) % S.teams.length;
    }
    if (S.pos >= FLOW.length - 1) return;
    S.pos++;
    if (FLOW[S.pos].k === "results") { S.done = true; checkAchievements(); }
    save();
    transition(renderFlow);
  }
  function startJourney(teams, character) {
    S = newState(teams, character); ui.lastMeters = null; save();
    transition(renderFlow);
  }

  const ACTIONS = {
    newgame() { ui.narr = 0; transition(renderNarrative); },
    continue() { const s = loadSave(); if (!s) return; S = s; ui.lastMeters = null; transition(renderFlow); },
    sources: openSources, settings: openSettings, score: openScore, menu: () => openMenu(),
    "modal-close": closeModal, fullscreen,
    "narr-next"() {
      if (finishTyping($("#typeTarget"))) return;
      if (ui.narr < D.narrative.length - 1) { ui.narr++; renderNarrative(); } else transition(renderTeams);
    },
    "narr-skip"() { clearInterval(typeIv); transition(renderTeams); },
    "team-count"(el) { readTeamNames(); ui.teamCount = Number(el.dataset.n); renderTeams(); const b = $(`[data-n="${ui.teamCount}"]`); if (b) b.focus(); },
    "teams-confirm"() { readTeamNames(); transition(renderCharacters); },
    "char-pick"(el) {
      ui.picked = el.dataset.id; AU.play("select");
      rerender(renderCharacters);
      const b = $(`[data-id="${ui.picked}"]`); if (b) b.focus({ preventScroll: true });
    },
    "char-confirm"() {
      if (!ui.picked) return;
      const teams = Array.from({ length: ui.teamCount }, (_, i) => ({ name: ui.teamNames[i] || TEAM_PRESETS[i].name, color: TEAM_PRESETS[i].color }));
      startJourney(teams, ui.picked);
    },
    "flow-next": advance,
    "turn-swap"() { if (!S) return; S.turn = (S.turn + 1) % S.teams.length; save(); const f = FLOW[S.pos]; if (f.k === "step") rerender(() => renderStep(f.id, false)); updateHud(); },
    "timer-toggle": toggleTimer,
    "set-timer"(el) { settings.timer = Number(el.dataset.timer); store.set(SETK, settings); applySettings(); },
    "ask-restart-same": () => openMenu("restart-same"),
    "ask-restart-new": () => openMenu("restart-new"),
    "ask-home": () => openMenu("home"),
    "restart-same"() { openMenu("restart-same"); },
    "restart-new"() { openMenu("restart-new"); },
    "restart-same-ok"() { closeModal(); const teams = S.teams.map((t) => ({ name: t.name, color: t.color })); startJourney(teams, S.character); },
    "restart-new-ok"() { closeModal(); S = null; store.del(SAVE); ui.picked = null; transition(renderTeams); },
    "home-ok"() { closeModal(); save(); S = null; transition(renderTitle); }
  };

  document.addEventListener("click", (e) => {
    AU.unlock();
    const tg = e.target.closest("[data-toggle]");
    if (tg) { toggleSetting(tg.dataset.toggle); AU.play("click"); return; }
    const ans = e.target.closest("[data-answer]");
    if (ans && !ans.disabled) { answerQuestion(Number(ans.dataset.answer)); return; }
    const ch = e.target.closest("[data-choose]");
    if (ch && !ch.disabled) { chooseOption(Number(ch.dataset.choose)); return; }
    const js = e.target.closest("[data-justify]");
    if (js && !js.disabled) { justify(Number(js.dataset.justify)); return; }
    const go = e.target.closest("[data-go]");
    if (go && !go.disabled && ACTIONS[go.dataset.go]) {
      const name = go.dataset.go;
      if (name !== "char-pick") AU.play("click");
      if (modal.contains(go) && ["score", "sources", "settings"].indexOf(name) >= 0) closeModal();
      ACTIONS[name](go);
    }
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (e.target && e.target.matches && e.target.matches("input, textarea, select")) {
      if (k === "enter" && ui.screen === "teams") { e.preventDefault(); ACTIONS["teams-confirm"](); }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!modal.hidden) { if (k === "escape") closeModal(); return; }
    if (k === "p") { toggleSetting("projector"); return; }
    if (k === "m") { toggleSetting("sfx"); return; }
    if (k === "f") { fullscreen(); return; }
    if (k === "s" && S) { openScore(); return; }
    if (k === "h" || k === "?") { openSettings(); return; }
    if (k === "t") { toggleTimer(); return; }
    const map = { "1": 1, "2": 2, "3": 3, "4": 4, a: 1, b: 2, c: 3, d: 4 };
    if (map[k] && ui.screen === "flow") {
      const b = $(`#screen [data-key="${map[k]}"]:not([disabled])`);
      if (b) { e.preventDefault(); b.click(); }
      return;
    }
    if (k === "enter" || k === " " || k === "arrowright") {
      const a = document.activeElement;
      if (a && a.tagName === "BUTTON" && a !== screen && k !== "arrowright") return; // o próprio botão já responde
      const b = $("#screen [data-primary]:not([disabled])");
      if (b) { e.preventDefault(); b.click(); }
    }
  });

  /* ---------- início ---------- */
  document.documentElement.style.setProperty("--meander", `url("${PX.meanderURL("#e2b54a", "#8c3a2b")}")`);
  PX.init($("#stage"), $("#fx"));
  applySettings();
  document.addEventListener("pointerdown", () => { AU.unlock(); if (settings.music) AU.setMusic(true); }, { once: true });
  renderTitle();
})();
