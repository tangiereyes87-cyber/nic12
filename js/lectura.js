/* Lectura dinámica: conceptos que se explican al tocarlos, paso a paso, voz, figuras que responden y cifras animadas.
   No cambia ni una palabra del documento: solo envuelve, oculta o resalta lo que ya está. */
window.Lectura = (() => {
  const def = Object.fromEntries(window.PRACTICA.tarjetas.map(([t, d]) => [t, d]));
  /* De la expresión más larga a la más corta, para no partir una dentro de otra */
  const terminos = [
    [/impuesto mínimo mundial/i, "Impuesto mínimo mundial"], [/conciliación tributaria/i, "Conciliación tributaria"], [/contribuci(ón|ones) temporal(es)?/i, "Contribución temporal"],
    [/método del balance/i, "Método del balance"], [/diferencias? temporarias?/i, "Diferencia temporaria"], [/diferencias? permanentes?/i, "Diferencia permanente"],
    [/activos? (por impuestos? )?diferidos?/i, "Activo diferido"], [/pasivos? (por impuestos? )?diferidos?/i, "Pasivo diferido"],
    [/impuestos? diferidos?/i, "Impuesto diferido"], [/impuesto corriente/i, "Impuesto corriente"], [/base fiscal/i, "Base fiscal"], [/tasa efectiva/i, "Tasa efectiva"]
  ];
  const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Conceptos: la primera vez que aparecen en cada apartado ---------- */
  function marcar(art) {
    const faltan = new Set(terminos);
    art.querySelectorAll(":scope > p").forEach(p => {
      for (let sigue = true; sigue;) {
        sigue = false;
        const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("a, .termino") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
        for (let n = w.nextNode(); n && !sigue; n = w.nextNode()) for (const t of faltan) {
          const m = t[0].exec(n.data);
          if (!m) continue;
          const r = n.splitText(m.index); r.splitText(m[0].length);
          const s = document.createElement("span");
          s.className = "termino"; s.tabIndex = 0; s.dataset.tip = `<b>${t[1]}</b>${def[t[1]]}`; s.setAttribute("aria-describedby", "tip");
          r.replaceWith(s); s.append(r);
          faltan.delete(t); sigue = true; break;
        }
      }
    });
  }

  /* ---------- Paso a paso ---------- */
  function preparar(art) {
    const barra = document.createElement("div"), pie = document.createElement("div");
    barra.className = "lee"; pie.className = "lee-pie"; pie.hidden = true;
    barra.innerHTML = `${"speechSynthesis" in window ? `<button data-voz aria-pressed="false">Escuchar</button>` : ""}<button data-pasos aria-pressed="false">Paso a paso</button><span role="status"></span>`;
    pie.innerHTML = `<button class="boton suave" data-ant>Anterior</button><span aria-live="polite"></span><button class="boton" data-sig>Siguiente</button>`;
    const pasos = [];
    [...art.children].forEach(e => { if (e.tagName === "H2") return; if (e.tagName === "P" || !pasos.length) pasos.push([]); pasos.at(-1).push(e); });
    art.querySelector("h2").after(barra); art.append(pie);
    const L = art.lectura = { pasos, i: 0, activo: false };
    const bP = barra.querySelector("[data-pasos]"), ant = pie.querySelector("[data-ant]"), sig = pie.querySelector("[data-sig]");
    L.pintar = mover => {
      pasos.forEach((g, k) => g.forEach(e => e.classList.toggle("fuera", L.activo && k !== L.i)));
      art.classList.toggle("por-pasos", L.activo); pie.hidden = !L.activo;
      bP.setAttribute("aria-pressed", L.activo); bP.textContent = L.activo ? "Ver todo el texto" : "Paso a paso";
      pie.querySelector("span").textContent = `Idea ${L.i + 1} de ${pasos.length}`;
      pie.style.setProperty("--p", (L.i + 1) / pasos.length);
      ant.disabled = !L.i; sig.textContent = L.i + 1 < pasos.length ? "Siguiente" : "Terminar";
      if (L.activo) pasos[L.i].forEach(e => e.classList.contains("rv") && e.classList.add("on"));
      if (mover) art.scrollIntoView({ behavior: quieto() ? "instant" : "smooth", block: "start" });
    };
    L.ir = (k, mover) => { L.i = k; L.pintar(mover); };
    bP.onclick = () => { callar(); L.activo = !L.activo; L.ir(0, true); };
    ant.onclick = () => { callar(); L.ir(L.i - 1, true); };
    sig.onclick = () => { callar(); if (L.i + 1 < pasos.length) L.ir(L.i + 1, true); else { L.activo = false; L.ir(0, true); bP.focus({ preventScroll: true }); } };
    const bV = barra.querySelector("[data-voz]");
    if (bV) bV.onclick = () => { const mia = hablando === art; callar(); if (!mia) leer(art, bV, barra.querySelector("[role=status]")); };
  }
  /* Si un enlace apunta a algo oculto por el paso a paso, lo muestra */
  function mostrar(el) {
    const art = el.closest(".por-pasos"); if (!art || art === el) return;
    const k = art.lectura.pasos.findIndex(g => g.some(e => e.contains(el))); if (k >= 0) art.lectura.ir(k);
  }

  /* ---------- Voz: solo voces instaladas en el equipo, para no enviar el texto a nadie ---------- */
  let hablando = null, turno = 0;
  function callar() {
    turno++; hablando = null;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    document.querySelectorAll(".leyendo").forEach(e => e.classList.remove("leyendo"));
    document.querySelectorAll("[data-voz]").forEach(b => { b.textContent = "Escuchar"; b.setAttribute("aria-pressed", "false"); });
  }
  const voces = () => new Promise(ok => {
    const v = speechSynthesis.getVoices(); if (v.length) return ok(v);
    const fin = () => ok(speechSynthesis.getVoices()); speechSynthesis.addEventListener("voiceschanged", fin, { once: true }); setTimeout(fin, 1200);
  });
  async function leer(art, boton, estado) {
    const t = turno; hablando = art; estado.textContent = "";
    boton.textContent = "Detener"; boton.setAttribute("aria-pressed", "true");
    const es = (await voces()).filter(v => /^es\b/i.test(v.lang) && v.localService), voz = es.find(v => /es[-_](EC|MX|CO|PE|US|419)/i.test(v.lang)) || es[0];
    if (t !== turno) return;
    if (!voz) { callar(); estado.textContent = "Este equipo no tiene una voz en español instalada."; return; }
    const L = art.lectura, parrafos = [...art.querySelectorAll(":scope > p")].slice(L.activo ? L.i : 0);
    for (const p of parrafos) {
      if (L.activo) L.ir(L.pasos.findIndex(g => g.includes(p)));
      document.querySelectorAll(".leyendo").forEach(e => e.classList.remove("leyendo"));
      p.classList.add("leyendo"); p.scrollIntoView({ behavior: quieto() ? "instant" : "smooth", block: "center" });
      for (const frase of p.textContent.split(/(?<=[;:]|\.(?= [A-ZÁÉÍÓÚÑ])) /)) {
        await new Promise(ok => { const u = new SpeechSynthesisUtterance(frase); u.voice = voz; u.lang = voz.lang; u.onend = u.onerror = ok; speechSynthesis.speak(u); });
        if (t !== turno) return;
      }
    }
    callar();
  }

  /* ---------- Cifras que cuentan hasta su valor ---------- */
  function contar(b) {
    const fin = b.textContent, m = fin.match(/^([\d.]+(?:,\d+)?)( %| mil)?$/); if (!m || quieto()) return;
    const dec = (m[1].split(",")[1] || "").length, v = parseFloat(m[1].replace(/\./g, "").replace(",", ".")), t0 = performance.now();
    const paso = t => {
      const x = Math.min(1, (t - t0) / 1100), e = 1 - (1 - x) ** 3;
      b.textContent = x < 1 ? window.Graficos.num(v * e, dec) + (m[2] || "") : fin;
      if (x < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  function activar(raiz) {
    callar();
    raiz.querySelectorAll(".apartado").forEach(a => { marcar(a); if (a.querySelector(":scope > h2")) preparar(a); });
    const ob = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ob.unobserve(e.target); e.target.tagName === "MARK" ? e.target.classList.add("visto") : contar(e.target); }), { rootMargin: "0px 0px -12% 0px" });
    raiz.querySelectorAll(".apartado > p mark, .cifras b").forEach(e => ob.observe(e));

    raiz.querySelectorAll(".tiempo").forEach(ol => {
      const f = document.createElement("div"); f.className = "alterna"; f.setAttribute("role", "group"); f.setAttribute("aria-label", "Filtrar los momentos");
      f.innerHTML = ["Todo", "Ecuador", "Mundo"].map((x, i) => `<button aria-pressed="${!i}">${x}</button>`).join(""); ol.before(f);
      f.querySelectorAll("button").forEach(b => b.onclick = () => {
        f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
        ol.querySelectorAll("li").forEach(li => li.classList.toggle("apagado", b.textContent !== "Todo" && li.querySelector("small").textContent !== b.textContent));
      });
    });
    raiz.querySelectorAll(".ruta").forEach(ol => {
      const n = ol.children.length, e = document.createElement("p"); e.className = "ruta-estado"; e.setAttribute("role", "status"); ol.after(e);
      const ver = () => { const h = ol.querySelectorAll(".hecho").length; e.textContent = !h ? "Toca cada paso para marcarlo como hecho." : h < n ? `Llevas ${h} de ${n} pasos.` : "¡Ruta completa!"; };
      [...ol.children].forEach((li, i) => {
        const c = li.querySelector("i"), b = document.createElement("button"); b.textContent = i + 1; b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", `Marcar el paso ${i + 1}: ${li.querySelector("b").textContent}`);
        c.replaceChildren(b); const alternar = () => { const h = li.classList.toggle("hecho"); b.setAttribute("aria-pressed", h); b.textContent = h ? "✓" : i + 1; ver(); }; li.onclick = alternar;
      });
      ver();
    });
    /* Figura 5: cada país lleva al párrafo que lo cuenta */
    const parrafo = { "Italia": 1, "Indonesia": 2, "Corea del Sur": 3, "Estados Unidos": 5, "Argelia": 6, "Brasil": 8 };
    raiz.querySelectorAll(".usos li").forEach(li => { const k = parrafo[li.querySelector("b").textContent]; if (k) li.insertAdjacentHTML("beforeend", `<a href="#/seccion-3/p-3-2-${k}" aria-label="Leer el estudio de ${li.querySelector("b").textContent}">Leer el estudio</a>`); });
  }
  return { activar, mostrar, callar };
})();
