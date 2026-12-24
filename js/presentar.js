/* Modo presentación: arma diapositivas con las frases, cifras y figuras que ya tiene cada sección.
   También activa el cálculo paso a paso de UNACEM Ecuador. */
window.Presentar = (() => {
  const C = window.CONTENIDO, V = window.VISUALES, K = window.Componentes, { esc } = K, { num } = window.Graficos;
  const dlg = document.createElement("dialog");
  dlg.id = "presenta"; dlg.setAttribute("aria-label", "Presentación de la sección");
  dlg.innerHTML = `<div class="dia" tabindex="-1"></div><footer><button data-p="-1">Anterior</button><span aria-live="polite"></span><button data-p="1">Siguiente</button><button data-fin>Salir</button></footer><i class="dia-via"></i>`;
  document.body.append(dlg);
  const lona = dlg.querySelector(".dia");
  let dias = [], i = 0;

  function armar(s) {
    const cfg = Gestion.cfg.secciones[s.id], l = [];
    l.push(["portadilla", `<img class="dia-fondo" src="${esc(cfg.imagen || V.imagenes[s.id])}" alt=""><div><b class="dia-n">${s.num}</b><h2>${s.titulo}</h2>${cfg.responsable ? `<p class="dia-quien">${cfg.foto ? `<img src="${esc(cfg.foto)}" alt="">` : ""}<span>${esc(cfg.responsable)}</span></p>` : ""}</div>`]);
    l.push(["ideas", `<h2>Lo esencial</h2><ol>${window.PRACTICA.esencial[s.id].map(([t]) => `<li>${t}</li>`).join("")}</ol>`]);
    s.apartados.forEach(a => {
      const txt = a.bloques.filter(b => b.t === "p").map(b => b.html).join(" "), fr = V.frases.filter(f => txt.includes(f)), ci = V.cifras[s.id].filter(c => c[2] === a.id);
      l.push(["apunte", `<h2><b>${a.num}</b>${a.titulo}</h2>${fr.map(f => `<p class="dia-frase">${f[0].toUpperCase() + f.slice(1)}.</p>`).join("")}${ci.length ? `<ul class="dia-cifras">${ci.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join("")}</ul>` : ""}`]);
      a.bloques.filter(b => b.t === "figura").forEach(b => l.push(["lamina", K.bloques({ id: "", bloques: [b] })]));
    });
    l.push(["cierre", `<div><h2>¿Preguntas?</h2><p>Sección ${s.num}. ${s.titulo}</p></div>`]);
    return l;
  }
  function pintar() {
    const [tipo, html] = dias[i];
    lona.className = "dia " + tipo; lona.innerHTML = html;
    lona.querySelectorAll("a").forEach(a => a.replaceWith(...a.childNodes));
    lona.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
    lona.querySelectorAll(".datos").forEach(e => e.remove());
    lona.querySelectorAll(".rv").forEach(e => e.classList.add("on"));
    K.activar(lona);
    dlg.querySelector("footer span").textContent = `${i + 1} de ${dias.length}`;
    dlg.querySelector("[data-p='-1']").disabled = !i; dlg.querySelector("[data-p='1']").disabled = i === dias.length - 1;
    dlg.querySelector(".dia-via").style.transform = `scaleX(${(i + 1) / dias.length})`;
    lona.scrollTop = 0; if (dlg.querySelector("footer button:focus:disabled") || !dlg.contains(document.activeElement)) lona.focus();
  }
  const mover = d => { const n = i + d; if (n >= 0 && n < dias.length) { i = n; pintar(); } };
  function abrir(id) {
    Lectura.callar(); dias = armar(C.find(s => s.id === id)); i = 0; dlg.showModal(); pintar(); lona.focus();
    document.documentElement.requestFullscreen?.().catch(() => {}); // si el navegador no deja, ocupa la ventana
  }
  dlg.querySelectorAll("[data-p]").forEach(b => b.onclick = () => mover(+b.dataset.p));
  dlg.querySelector("[data-fin]").onclick = () => dlg.close();
  dlg.onclose = () => { lona.innerHTML = ""; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
  dlg.onkeydown = e => {
    const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] || (e.key === " " && e.target === lona ? 1 : 0);
    if (d) { e.preventDefault(); mover(d); }
  };
  addEventListener("hashchange", () => { if (dlg.open) dlg.close(); });

  /* ---------- Cálculo de la Tabla 9, año 2024 ---------- */
  const pasos = [
    ["Utilidad antes del impuesto a la renta", "", 20957, "Es lo que ganó la empresa según sus libros."],
    ["Gastos no deducibles", "+ 3.801", 24758, "Se suman los gastos que el fisco no acepta."],
    ["Otras deducciones", "− 1.927", 22831, "Se restan y queda la utilidad gravable."],
    ["Parte de nueva inversión", "2.685 × 22 %", 591, "Esa parte de la ganancia paga una tarifa menor."],
    ["El resto de la ganancia", "20.146 × 25 %", 5037, "Lo demás paga la tarifa general."],
    ["Impuesto a la renta causado", "591 + 5.037", 5628, "Es el impuesto del año."]
  ];
  function activar(raiz) {
    raiz.querySelectorAll("[data-presentar]").forEach(b => b.onclick = () => abrir(b.dataset.presentar));
    raiz.querySelectorAll(".calculo").forEach(el => {
      let n = 1;
      const ver = () => {
        el.innerHTML = `<ol>${pasos.slice(0, n).map(([t, o, v, x], k) => `<li class="${k === n - 1 ? "nuevo" : ""} ${k === 5 ? "fin" : ""}"><span><b>${t}</b><small>${x}</small></span><em>${o}</em><strong>${num(v)}</strong></li>`).join("")}</ol><button class="boton">${n < pasos.length ? "Siguiente paso" : "Empezar de nuevo"}</button>`;
        el.querySelector("button").onclick = () => { n = n < pasos.length ? n + 1 : 1; ver(); el.querySelector("button").focus({ preventScroll: true }); };
      };
      ver();
    });
  }
  return { activar, abrir };
})();
