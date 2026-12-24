/* Páginas, navegación, índice automático, búsqueda, tema y progreso. */
(() => {
  const C = window.CONTENIDO, K = window.Componentes, { esc, plano, ico } = K, V = window.VISUALES;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const main = $("#pagina"), raiz = document.documentElement;
  const orden = [...C.map(s => s.id), "bibliografia"];
  const nombre = id => { const s = C.find(x => x.id === id); return s ? (s.num ? `${s.num}. ${s.titulo}` : s.titulo) : { bibliografia: "Bibliografía general", inicio: "Inicio", indices: "Índice de tablas y figuras", gestion: "Gestión", legal: "Aviso legal y privacidad", practica: "Zona de práctica" }[id]; };

  /* ---------- Índice automático a partir del contenido ---------- */
  const elementos = C.flatMap(s => s.apartados.flatMap(a => a.bloques.filter(b => b.t === "tabla" || b.t === "figura").map(b => ({ t: b.t, n: b.n, titulo: b.titulo, pagina: s.id }))));
  const donde = {}; // ancla -> página
  C.forEach(s => s.apartados.forEach(a => { donde[a.id] = s.id; }));
  elementos.forEach(e => { donde[`${e.t}-${e.n}`] = e.pagina; });

  const indice = () => `<ol class="indice">${C.map(s => `<li data-pag="${s.id}"><a class="i-sec" href="#/${s.id}">${s.num ? `<b>${s.num}</b>` : ""}<span>${s.titulo}</span></a>
      ${s.num ? `<ol>${s.apartados.map(a => `<li><a data-ap="${a.id}" href="#/${s.id}/${a.id}"><b>${a.num}</b><span>${a.titulo}</span></a></li>`).join("")}</ol>` : ""}</li>`).join("")}
      <li data-pag="bibliografia"><a class="i-sec" href="#/bibliografia"><span>Bibliografía</span></a></li></ol>`;

  /* ---------- Páginas ---------- */
  const navPie = id => {
    const i = orden.indexOf(id), a = orden[i - 1] || "inicio", b = orden[i + 1];
    return `<nav class="pie-nav" aria-label="Página anterior y siguiente"><a href="#/${a}"><small>Anterior</small>${nombre(a)}</a>${b ? `<a class="sig" href="#/${b}"><small>Siguiente</small>${nombre(b)}</a>` : `<a class="sig" href="#/inicio"><small>Volver</small>Inicio</a>`}</nav>`;
  };
  const refsDe = id => [...Citas.porSeccion[id]].sort((a, b) => Citas.refs.indexOf(a[0]) - Citas.refs.indexOf(b[0]));
  const bloqueRefs = (id, titulo) => { const l = refsDe(id); return `<section class="refs" id="refs-${id}"><header><h2>${titulo}</h2><p>${l.length} fuentes citadas en esta página, con el lugar donde aparece cada una.</p></header><ol>${l.map(([r, lug]) => K.referencia(r, lug)).join("")}</ol></section>`; };
  const fondoDe = (sec, cfg) => `<img class="cab-fondo" src="${esc(cfg && cfg.imagen || (sec.num ? V.imagenes[sec.id] : V.imagenes.portada))}" alt="">`;

  function inicio() {
    const p = Gestion.cfg.portada, ed = Gestion.edita;
    const datos = [["Universidad", p.universidad], ["Carrera", p.carrera], ["Asignatura", p.asignatura], ["Docente", p.docente], ["Período", p.periodo]].filter(d => d[1] || (ed && ["Universidad", "Carrera", "Asignatura"].includes(d[0])));
    return `<section class="hero"><img class="hero-foto" src="${esc(p.imagen || V.imagenes.portada)}" alt="">
        <div class="hero-texto"><h1><span>NIC 12:</span> IMPUESTO A LAS GANANCIAS</h1><p class="sub">Una mirada a los fundamentos, aplicación, evidencia internacional y realidad ecuatoriana.</p>
          <p class="obj">Este trabajo busca explicar la NIC 12 con palabras sencillas, sin perder el rigor que pide un tema con efectos en dinero real.</p>
          <a class="boton claro" href="#/introduccion">Explorar investigación</a></div>
        <figure class="hero-graf"><div class="brecha"></div><figcaption>Lo que vale un vehículo de 30.000 dólares en los libros y para la ley. La franja dorada es la diferencia que estudia la NIC 12 (<a href="#/ir/tabla-4">Tabla 4</a>).</figcaption></figure></section>
      ${datos.length || p.integrantes.length || ed ? `<section class="credenciales">${datos.map(([k, v]) => `<div><small>${k}</small><b class="${v ? "" : "falta"}">${esc(v) || "Por completar"}</b></div>`).join("")}
        <div class="integrantes"><small>Integrantes</small>${p.integrantes.length ? `<ul>${p.integrantes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : `<b class="falta">Por completar</b>`}</div>
        ${ed ? `<a class="boton suave" href="#/gestion/g-portada">${ico("editar")}Editar portada</a>` : ""}</section>` : ""}
      <section class="indice-general"><header><h2>Índice general</h2><p>Accede directamente a cada apartado.</p><a href="#/indices">Índice de tablas y figuras</a></header>${indice()}</section>
      ${Practica.invitacion()}<section class="entradas"><h2>Cuatro partes que se apoyan entre sí</h2>${C.filter(s => s.num).map(s => `<a class="entrada rv" href="#/${s.id}">
          <div class="entrada-foto"><img src="${esc(Gestion.cfg.secciones[s.id].imagen || V.imagenes[s.id])}" alt="" loading="lazy" width="1500" height="1000"></div><div><b class="entrada-n">${s.num}</b><h3>${s.titulo}</h3><ul>${s.apartados.map(a => `<li>${a.num} ${a.titulo}</li>`).join("")}</ul></div></a>`).join("")}</section>`;
  }

  const lateral = () => `<aside class="lateral"><nav aria-label="Índice general">${indice()}</nav></aside>`;

  function seccion(s) {
    const cfg = Gestion.cfg.secciones[s.id];
    return `<header class="cab">${fondoDe(s, cfg)}<div class="cab-in"><div><p class="cab-n" aria-hidden="true">${s.num}</p><h1><span class="solo-lector">${s.num}. </span>${s.titulo}</h1>
        <ul class="cab-lista">${s.apartados.map(a => `<li><a href="#/${s.id}/${a.id}"><b>${a.num}</b>${a.titulo}</a></li>`).join("")}</ul><button class="boton claro presentar" data-presentar="${s.id}">Presentar a pantalla completa</button></div></div></header>
      <ul class="cifras">${V.cifras[s.id].map(([n, t, a]) => `<li><b>${n}</b><span>${t}</span><a href="#/${s.id}/${a}">Apartado ${a.replace("-", ".")}</a></li>`).join("")}</ul>
      <div class="con-lateral">${lateral()}<div class="contenido"><div class="presenta">${K.ficha(s, cfg, Gestion.edita)}${cfg.video || Gestion.edita ? K.video(s, cfg) : ""}</div>${Practica.esencial(s.id)}
        ${s.apartados.map(a => `<article class="apartado" id="${a.id}" data-apartado="${a.id}"><h2><b>${a.num}</b>${a.titulo}</h2>${K.bloques(a)}</article>`).join("")}
        ${Practica.cuestionario(s.id, s.num)}${bloqueRefs(s.id, `Bibliografía de la sección ${s.num}`)}${navPie(s.id)}</div></div>`;
  }

  function suelta(s) {
    const intro = s.id === "introduccion", ap = s.apartados[0];
    return `<header class="cab corta">${fondoDe(s)}<div class="cab-in"><div><h1>${s.titulo}</h1></div></div></header>
      <div class="con-lateral">${lateral()}<div class="contenido"><article class="apartado ${intro ? "intro" : "conclusiones"}" id="${s.id}">${K.bloques(ap)}</article>
      ${intro ? `<ol class="recorrido">${C.filter(x => x.num).map(x => `<li><a href="#/${x.id}"><b>${x.num}</b><span>${x.titulo}</span></a></li>`).join("")}</ol>` : ""}
      ${bloqueRefs(s.id, intro ? "Fuentes citadas en la introducción" : "Fuentes citadas en las conclusiones")}${navPie(s.id)}</div></div>`;
  }

  function bibliografia() {
    const lugares = r => C.filter(s => Citas.porSeccion[s.id].has(r)).map(s => ({ texto: s.num ? "Sección " + s.num : s.titulo, ancla: "refs-" + s.id, pagina: s.id }));
    return `<div class="con-lateral arriba">${lateral()}<div class="contenido"><header class="cab-simple"><h1>Bibliografía general</h1><p>${Citas.refs.length} fuentes del documento. Cada una indica las secciones que la citan.</p></header>
      <div class="bib-filtros"><input type="search" id="bib-q" placeholder="Autor, título, revista o año" aria-label="Buscar en la bibliografía"><div class="alterna" role="group" aria-label="Filtrar por sección"><button data-sec="" aria-pressed="true">Todas</button>${C.filter(s => s.num).map(s => `<button data-sec="${s.id}" aria-pressed="false">Sección ${s.num}</button>`).join("")}</div></div>
      <p class="bib-n" role="status"></p><section class="refs"><ol>${Citas.refs.map(r => K.referencia(r, lugares(r), true)).join("")}</ol></section>${navPie("bibliografia")}</div></div>`;
  }

  const indices = () => `<div class="contenido centro"><header class="cab-simple"><h1>Índice de tablas y figuras</h1></header>${["tabla", "figura"].map(t => `<section class="lista-idx"><h2>Índice de ${t}s</h2><ol>${elementos.filter(e => e.t === t).sort((a, b) => a.n - b.n).map(e => `<li><a href="#/${e.pagina}/${t}-${e.n}"><b>${t === "tabla" ? "Tabla" : "Figura"} ${e.n}</b><span>${e.titulo}</span><small>Sección ${e.pagina.slice(-1)}</small></a></li>`).join("")}</ol></section>`).join("")}</div>`;

  /* ---------- Enrutador ---------- */
  let actual = null;
  const observador = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); observador.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });

  function irA(ancla, suave) {
    const el = ancla && document.getElementById(ancla);
    if (!el) { window.scrollTo(0, 0); return; }
    Lectura.mostrar(el);
    const pieza = el.closest(".rv");
    if (pieza) { pieza.style.transition = "none"; pieza.classList.add("on"); pieza.offsetHeight; pieza.style.transition = ""; }
    el.scrollIntoView({ behavior: suave ? "smooth" : "instant", block: "start" });
    el.classList.add("destello"); setTimeout(() => el.classList.remove("destello"), 1800);
  }

  function navegar() {
    let [, pag = "inicio", ancla] = location.hash.split("/");
    pag = pag || "inicio";
    if (pag === "ir") { location.replace(`#/${donde[ancla] || "inicio"}/${ancla}`); return; }
    if (pag === "gestion" && !Gestion.edita) pag = "inicio";
    const s = C.find(x => x.id === pag);
    if (!s && !["inicio", "bibliografia", "indices", "gestion", "legal", "practica"].includes(pag)) { location.replace("#/inicio"); return; }
    cerrarTodo();
    if (pag === actual && pag !== "gestion") { irA(ancla, true); return; }
    const primera = actual === null;
    actual = pag;
    const pintar = () => {
      aplicarFondo();
      main.innerHTML = s ? (s.num ? seccion(s) : suelta(s)) : { inicio, bibliografia, indices, gestion: Gestion.pagina, legal: () => window.LEGAL(Gestion.edita), practica: Practica.pagina }[pag]();
      document.title = (pag === "inicio" ? "" : nombre(pag) + " | ") + "NIC 12: Impuesto a las ganancias";
      K.activar(main); Practica.activar(main); Lectura.activar(main); Presentar.activar(main);
      if (pag === "gestion") Gestion.activar(main);
      if (pag === "bibliografia") activarBib();
      if (pag === "inicio") Graficos.brecha($(".hero-graf .brecha"), V.vehiculo, { portada: true, alto: innerWidth < 700 ? 230 : 380, margen: { t: 20, r: 26, b: 34, l: 26 } });
      $$(".rv").forEach(e => observador.observe(e));
      $$("[data-pag]").forEach(e => e.classList.toggle("actual", e.dataset.pag === pag));
      $$("[data-pag].actual > a, a[data-pag].actual").forEach(e => e.setAttribute("aria-current", "page"));
      $$("a[data-pag]:not(.actual)").forEach(e => e.removeAttribute("aria-current"));
      irA(ancla); alDesplazar();
    };
    if (!primera && document.startViewTransition && !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = document.startViewTransition(() => { if (actual === pag) pintar(); }); // se omite si ya se pidió otra página
      t.ready.catch(() => {}); t.finished.catch(() => {});
    } else pintar();
  }

  /* ---------- Progreso y apartado actual ---------- */
  function alDesplazar() {
    const max = raiz.scrollHeight - innerHeight;
    $("#progreso").style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    $("#subir").classList.toggle("ver", scrollY > 700);
    let ap = null;
    $$("[data-apartado]").forEach(a => { if (a.getBoundingClientRect().top < innerHeight * 0.35) ap = a.dataset.apartado; });
    $$("[data-ap]").forEach(a => a.classList.toggle("aqui", a.dataset.ap === ap));
    const s = C.find(x => x.id === actual), a = s && s.apartados.find(x => x.id === ap);
    $("#ubicacion").textContent = !s ? nombre(actual) || "" : a && a.num ? `${a.num} ${a.titulo}` : nombre(actual);
  }
  let pend = false;
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; alDesplazar(); }); } }, { passive: true });

  /* ---------- Bibliografía: filtros ---------- */
  function activarBib() {
    let sec = "";
    const ver = () => {
      const q = plano($("#bib-q").value); let n = 0;
      Citas.refs.forEach(r => { const el = document.getElementById(r.id); el.hidden = !(plano(el.textContent).includes(q) && (!sec || Citas.porSeccion[sec].has(r))); n += !el.hidden; });
      $(".bib-n").textContent = n ? `${n} ${n === 1 ? "fuente" : "fuentes"}` : "Ninguna fuente coincide. Prueba con otro apellido o quita el filtro de sección.";
    };
    $("#bib-q").oninput = ver;
    $$("[data-sec]").forEach(b => b.onclick = () => { sec = b.dataset.sec; $$("[data-sec]").forEach(x => x.setAttribute("aria-pressed", x === b)); ver(); });
    ver();
  }

  /* ---------- Búsqueda ---------- */
  const limpio = h => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent; };
  const fichas = [];
  C.forEach(s => s.apartados.forEach(a => {
    if (s.num) fichas.push({ tipo: "Apartado", titulo: `${a.num} ${a.titulo}`, txt: "", href: `#/${s.id}/${a.id}` });
    let p = 0;
    a.bloques.forEach(b => {
      if (b.t === "p") fichas.push({ tipo: "Texto", titulo: a.num ? `${a.num} ${a.titulo}` : a.titulo, txt: limpio(b.html), href: `#/${s.id}/p-${a.id}-${++p}` });
      else if (b.t !== "ecuacion") fichas.push({ tipo: b.t === "tabla" ? "Tabla" : "Figura", titulo: `${b.t === "tabla" ? "Tabla" : "Figura"} ${b.n}. ${b.titulo}`, txt: limpio((b.filas || []).flat().join(" · ")), href: `#/${s.id}/${b.t}-${b.n}` });
    });
  }));
  Citas.refs.forEach(r => fichas.push({ tipo: "Fuente", titulo: limpio(`${r.autores} (${r.anio})`), txt: limpio(r.titulo + " " + r.fuente), href: `#/bibliografia/${r.id}` }));
  fichas.forEach(f => { f.p = plano(f.titulo + " " + f.txt); });

  const dlg = $("#buscador"), q = $("#q");
  function buscar() {
    const t = plano(q.value), pal = t.split(/\s+/).filter(Boolean), out = $("#resultados");
    if (t.length < 2) { out.innerHTML = `<p>Escribe un concepto, un país, un autor o un apartado.</p>`; return; }
    const r = fichas.filter(f => pal.every(x => f.p.includes(x))).slice(0, 40);
    const marcar = s => { const n = plano(s), i = n.length === s.length ? n.indexOf(pal[0]) : -1; if (i < 0) return esc(s.slice(0, 150)); const a = Math.max(0, i - 60); return (a ? "…" : "") + esc(s.slice(a, i)) + `<mark>${esc(s.slice(i, i + pal[0].length))}</mark>` + esc(s.slice(i + pal[0].length, i + 110)) + "…"; };
    out.innerHTML = r.length ? r.map(f => `<a href="${f.href}"><small>${f.tipo}</small><b>${esc(f.titulo)}</b>${f.txt ? `<span>${marcar(f.txt)}</span>` : ""}</a>`).join("") : `<p>No hay resultados para «${esc(q.value)}». Prueba con otra palabra.</p>`;
  }
  const abrirBusqueda = () => { cerrarTodo(); dlg.showModal(); q.select(); buscar(); };
  q.oninput = buscar;
  q.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); $("#resultados a")?.click(); } };
  $("#abrir-busqueda").onclick = abrirBusqueda;
  dlg.onclick = e => { if (e.target === dlg || e.target.closest("[data-cerrar]") || e.target.closest("#resultados a")) dlg.close(); };
  addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); abrirBusqueda(); } });

  /* ---------- Menú móvil, citas y ayudas ---------- */
  const cajon = $("#cajon"), pop = $("#cita-pop"), tip = $("#tip");
  $("#cajon-indice").innerHTML = indice() + `<a class="cajon-practica" data-pag="practica" href="#/practica">Zona de práctica</a>`;
  $("#abrir-indice").onclick = () => { cajon.showModal(); alDesplazar(); };
  cajon.onclick = e => { if (e.target === cajon || e.target.closest("[data-cerrar]") || e.target.closest("a")) cajon.close(); };
  function cerrarTodo() { if (dlg.open) dlg.close(); if (cajon.open) cajon.close(); if (dlgF.open) dlgF.close(); pop.hidden = true; tip.hidden = true; }

  document.addEventListener("click", e => {
    const c = e.target.closest("a.cita");
    if (c) {
      e.preventDefault();
      pop.innerHTML = `<ol>${K.referencia(Citas.buscar(c.dataset.ref))}</ol><a class="boton suave" href="#/bibliografia/${c.dataset.ref}">Ver en la bibliografía</a>`;
      pop.hidden = false; colocar(pop, c.getClientRects()[0]);
    } else if (!e.target.closest("#cita-pop")) pop.hidden = true;
    const mismo = e.target.closest('a[href^="#/"]');
    if (mismo && !c && mismo.getAttribute("href") === location.hash) { e.preventDefault(); navegar(); }
  });
  function colocar(el, r) {
    const w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
    el.style.top = (r.top - h - 10 > 70 ? r.top - h - 10 : Math.min(r.bottom + 10, innerHeight - h - 12)) + "px";
  }
  const mostrarTip = e => { const t = e.target.closest?.("[data-tip]"); if (!t) { tip.hidden = true; return; } tip.innerHTML = t.dataset.tip; tip.hidden = false; colocar(tip, (t.querySelector("path,circle,i") || t).getBoundingClientRect()); };
  document.addEventListener("pointerover", mostrarTip); document.addEventListener("focusin", mostrarTip);
  addEventListener("scroll", () => { tip.hidden = true; pop.hidden = true; }, { passive: true });
  addEventListener("keydown", e => { if (e.key === "Escape") { pop.hidden = true; tip.hidden = true; } });

  /* ---------- Fondo general ---------- */
  function aplicarFondo() {
    const f = Gestion.cfg.fondo || "";
    $("#fondo").style.backgroundImage = f ? `url("${f.startsWith("data:") ? f : encodeURI(f)}")` : "";
    raiz.classList.toggle("con-fondo", !!f);
  }
  const dlgF = $("#fondos");
  if (Gestion.edita) {
    const estado = dlgF.querySelector("[role=status]");
    const elegir = v => {
      const ok = Gestion.ponerFondo(v); aplicarFondo(); listar();
      estado.textContent = ok ? "Fondo cambiado. Se guarda solo en este navegador." : "Se ve ahora, pero la imagen es muy grande para guardarla en este navegador.";
    };
    const listar = () => {
      const act = Gestion.cfg.fondo || "", propia = act && !V.fondos.some(f => f[1] === act);
      dlgF.querySelector(".fondos-lista").innerHTML = [...(propia ? [["Mi imagen", act]] : []), ...V.fondos].map(([t, s]) => `<button aria-pressed="${s === act}" data-fondo="${esc(s)}"><i>${s ? `<img src="${esc(s)}" alt="">` : ""}</i>${t}</button>`).join("");
    };
    $("#abrir-fondos").onclick = () => { cerrarTodo(); listar(); dlgF.showModal(); };
    dlgF.onclick = e => { const b = e.target.closest("[data-fondo]"); if (b) elegir(b.dataset.fondo); else if (e.target === dlgF || e.target.closest("[data-cerrar]")) dlgF.close(); };
    dlgF.querySelector("input").onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { elegir(await Gestion.reducir(f, 1600)); } catch { estado.textContent = "No se pudo leer la imagen. Prueba con un archivo JPG o PNG."; }
      e.target.value = "";
    };
  } else { $("#abrir-fondos").remove(); dlgF.remove(); }

  /* ---------- Tema ---------- */
  const guardarTema = t => { try { localStorage.setItem("nic12-tema", t); } catch { /* opcional */ } };
  const rotuloTema = () => $("#tema").setAttribute("aria-label", raiz.dataset.tema === "oscuro" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  $("#tema").onclick = () => { raiz.dataset.tema = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro"; guardarTema(raiz.dataset.tema); rotuloTema(); };
  rotuloTema();

  $("#menu").innerHTML = C.map(s => `<a data-pag="${s.id}" href="#/${s.id}" title="${s.titulo}">${s.num ? "Sección " + s.num : s.titulo}</a>`).join("") + `<a data-pag="practica" href="#/practica">Práctica</a><a data-pag="bibliografia" href="#/bibliografia">Bibliografía</a>`;
  if (!Gestion.edita) $("#ir-gestion").remove();
  $("#subir").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  addEventListener("beforeprint", () => $$(".rv").forEach(e => e.classList.add("on")));
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  addEventListener("hashchange", navegar);
  navegar();
})();
