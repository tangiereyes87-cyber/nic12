/* Componentes reutilizables: bloques de texto, tablas, figuras, apoyos, ficha y video. */
window.Componentes = (() => {
  const V = window.VISUALES, G = window.Graficos, { num, esc } = G;
  const usadas = new Set();

  const icono = {
    editar: `<path d="M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4"/>`,
    persona: `<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>`,
    video: `<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3Z" fill="currentColor"/>`,
    fuera: `<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>`
  };
  const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${icono[n]}</svg>`;

  /* ---------- Texto ---------- */
  function texto(html) {
    V.frases.forEach(f => { if (html.includes(f)) { usadas.add(f); html = html.replace(f, `<mark>${f}</mark>`); } });
    return Citas.enlazar(html).replace(/\b(Figura|Tabla) (\d+)/g, (m, t, n) => `<a class="cruce" href="#/ir/${t.toLowerCase()}-${n}">${m}</a>`);
  }
  const nota = b => `<p class="nota">${texto(b.nota || "").replace(/^Nota\./, "<em>Nota.</em>")}</p>`;

  const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const ecuaciones = {
    1: "<b>Impuesto corriente</b> = Ganancia según la ley × Tarifa",
    2: "<b>Diferencia temporaria</b> = Valor en libros − Base fiscal",
    3: "<b>Impuesto diferido</b> = 260.000 × 25 % = 65.000 dólares",
    4: "<b>Gasto total</b> = Impuesto corriente + Impuesto diferido",
    5: `<b>Tasa efectiva</b> = ${frac("Gasto total por impuesto", "Utilidad antes de impuestos")} × 100`,
    6: `<b>Tasa sobre el gasto total 2024</b> = ${frac("6.734", "20.957")} × 100 = 32,13 %`
  };

  /* ---------- Tablas ---------- */
  const enTarjetas = [1, 5, 7], conFiltro = [6, 8];
  const esNumero = c => /^[\d(−–.,)%\s]*$/.test(c);

  function tabla(b) {
    const numCol = b.cab.map((_, i) => i > 0 && b.filas.every(f => esNumero(f[i])));
    const cuerpo = b.filas.map(f => `<tr class="${/total|neto|causado|gravable/i.test(f[0]) ? "suma" : ""}">${f.map((c, i) =>
      i ? `<td class="${numCol[i] ? "n" : ""}">${Citas.enlazar(c)}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("");
    const tar = enTarjetas.includes(b.n);
    return `<figure class="pieza tabla rv" id="tabla-${b.n}">
      <figcaption><span>Tabla ${b.n}</span><h4>${b.titulo}</h4>
        ${tar ? `<div class="alterna" role="group" aria-label="Forma de ver la tabla ${b.n}"><button data-vista="tarjetas" aria-pressed="true">Tarjetas</button><button data-vista="tabla" aria-pressed="false">Tabla</button></div>` : ""}
        ${conFiltro.includes(b.n) ? `<input type="search" class="filtro" placeholder="Filtrar la tabla" aria-label="Filtrar la tabla ${b.n}">` : ""}
      </figcaption>
      ${tar ? `<div class="tarjetas">${b.filas.map(f => `<article><h5>${f[0]}</h5>${f.slice(1).map((c, i) => `<p><small>${b.cab[i + 1]}</small>${c}</p>`).join("")}</article>`).join("")}</div>` : ""}
      <div class="desliza" ${tar ? "hidden" : ""} tabindex="0" role="region" aria-label="Tabla ${b.n}"><table><thead><tr>${b.cab.map((c, i) => `<th scope="col" class="${numCol[i] ? "n" : ""}">${c}</th>`).join("")}</tr></thead><tbody>${cuerpo}</tbody></table></div>
      <p class="vacio" hidden>Ninguna fila coincide con el filtro.</p>
      ${nota(b)}</figure>`;
  }

  /* ---------- Figuras ---------- */
  const nodo = (t, s, c = "") => `<div class="nodo ${c}"><b>${t}</b><span>${s}</span></div>`;
  const figuras = {
    1: () => `<div class="mapa"><ul><li>${nodo("NIC 12: impuesto a las ganancias", "Une lo que dicen los libros con lo que dice la ley", "raiz")}<ul>
        <li>${nodo("Impuesto corriente", "Lo que se paga por las ganancias del año", "ley")}</li>
        <li>${nodo("Diferencias entre libros y ley", "Se revisa si se compensan con el tiempo")}<ul>
          <li>${nodo("Temporarias", "Se compensan en otros años", "dif")}<ul>
            <li>${nodo("Pasivo diferido", "Se pagará más en el futuro", "dif")}</li><li>${nodo("Activo diferido", "Se pagará menos en el futuro", "dif")}</li></ul></li>
          <li>${nodo("Permanentes", "No dejan efecto futuro")}</li></ul></li></ul></li></ul></div>`,
    2: () => `<ol class="tiempo">${V.momentos.map((m, i) => `<li class="${m.ambito === "Mundo" ? "mundo" : ""}" style="--i:${i}"><time>${m.fecha}</time><p>${m.texto}</p><small>${m.ambito}</small></li>`).join("")}</ol>`,
    3: () => `<div class="camino" data-rama="">
        ${nodo("Comparar valor en libros y base fiscal", "¿Son distintos y la diferencia se compensará?", "raiz")}<i class="flecha"></i>
        ${nodo("¿Qué pasa con un bien?", "Mirar cuál valor es mayor")}<i class="flecha"></i>
        <div class="ramas">
          <div class="rama" data-r="mas"><button class="nodo libros" aria-pressed="false"><b>Vale más en libros</b><span>La ventaja se usó antes de tiempo</span></button><i class="flecha"></i>${nodo("Pasivo por impuesto diferido", "Se reconoce casi siempre", "dif")}</div>
          <div class="rama" data-r="menos"><button class="nodo libros" aria-pressed="false"><b>Vale menos en libros</b><span>Hoy se pagó de más</span></button><i class="flecha"></i>${nodo("Activo por impuesto diferido", "Solo si habrá ganancias para usarlo", "dif")}</div>
        </div><i class="flecha"></i><div class="nodo raiz"><b>Multiplicar la diferencia por la tarifa esperada</b></div></div>`,
    5: () => `<div class="usos"><p class="pregunta">${V.usos.pregunta}</p><ul>${V.usos.paises.map(([p, t]) => `<li><b>${p}</b><span>${t}</span></li>`).join("")}</ul></div>`,
    10: () => `<ol class="ruta">${V.ruta.map(([t, s], i) => `<li style="--i:${i}"><i>${i + 1}</i><b>${t}</b><span>${s}</span></li>`).join("")}</ol>`
  };

  function datosFigura(d) {
    const f = v => num(v, d.dec || 0) + (d.sufijo || "");
    const cab = d.tipo === "barras" ? ["Relación", "Coeficiente"] : ["", ...d.series.map(s => s.nombre)];
    const filas = d.tipo === "barras" ? d.items.map(i => [i.nombre, f(i.val)]) : d.cats.map((c, i) => [c, ...d.series.map(s => f(s.vals[i]))]);
    return `<details class="datos"><summary>Ver los datos</summary><div class="desliza"><table><thead><tr>${cab.map((c, i) => `<th class="${i ? "n" : ""}">${c}</th>`).join("")}</tr></thead>
      <tbody>${filas.map(r => `<tr>${r.map((c, i) => i ? `<td class="n">${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div></details>`;
  }

  function figura(b) {
    const d = V.figuras[b.n];
    return `<figure class="pieza figura rv" id="figura-${b.n}"><figcaption><span>Figura ${b.n}</span><h4>${b.titulo}</h4></figcaption>
      ${d ? `<div class="grafico" data-figura="${b.n}"></div>${datosFigura(d)}` : figuras[b.n]()}${nota(b)}</figure>`;
  }

  /* ---------- Apoyos complementarios ---------- */
  const apoyo = (titulo, cuerpo, fuente) => `<aside class="apoyo rv"><header><span>Apoyo visual</span><h4>${titulo}</h4></header>${cuerpo}<p class="nota">${Citas.enlazar(fuente)}</p></aside>`;
  const cuadros = (n, total, clase) => `<div class="cuadros" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i class="${i < n ? clase : ""}"></i>`).join("")}</div>`;
  const apoyos = {
    metodos: () => apoyo("Dos maneras de llegar al impuesto diferido", `<div class="versus">
        <div><h5>Mirar los resultados</h5><p>Compara la utilidad contable con la utilidad fiscal.</p></div>
        <div class="elige"><h5>Mirar el balance</h5><p>Compara lo que valen los bienes y las deudas en cada sistema.</p><small>Es la que conserva la norma actual</small></div></div>`,
      "Con base en Carvajal-Salgado y Espinoza-Párraga (2024)."),
    pilar2: () => apoyo("Lo que contaron 100 grandes compañías en 2023", `<div class="versus">
        <div>${cuadros(71, 100, "a")}<p><b class="grande">71 %</b> consideraba poco importante el efecto del nuevo impuesto.</p></div>
        <div>${cuadros(25, 100, "b")}<p><b class="grande">1 de cada 4</b> puso un número a lo que esperaba pagar.</p></div></div>`, "Cada cuadro es una compañía. Datos de Dekker y Kriek (2024)."),
    desgaste: () => apoyo("Un mismo bien, dos cifras de desgaste", `<div class="desgaste">
        <div class="mini"><h5>Desgaste anual (dólares)</h5><div data-barras='${JSON.stringify({ max: 2600, items: [{ nombre: "Según la ley", val: 2600, color: "ley" }, { nombre: "Según los libros", val: 1625, color: "libros" }] })}'></div></div>
        <div class="mini"><h5>Impuesto que resulta (dólares)</h5><div data-barras='${JSON.stringify({ max: 1404.69, dec: 2, items: [{ nombre: "Según la ley", val: 1051.25, color: "ley" }, { nombre: "Según los libros", val: 1404.69, color: "libros" }] })}'></div></div></div>`,
      "Ejercicio de Molina-Vera y Sánchez Quinde (2025)."),
    calculadora: () => apoyo("Calculadora de impuesto diferido", `<form class="calc">
        <div class="calc-ej" role="group" aria-label="Ejemplos del documento"><button type="button" data-ej="activo,928000,1188000,25">Clientes de Beta S.A.</button><button type="button" data-ej="activo,0,12000,25">Vehículo, año 3</button></div>
        <label>Partida<select name="tipo"><option value="activo">Bien o derecho</option><option value="pasivo">Deuda o provisión</option></select></label>
        <label>Valor en libros<input name="libros" type="number" min="0" step="any" value="928000"></label>
        <label>Base fiscal<input name="base" type="number" min="0" step="any" value="1188000"></label>
        <label>Tarifa (%)<input name="tarifa" type="number" min="0" max="100" step="any" value="25"></label>
        <output></output></form>`,
      "Aplica las reglas de la Tabla 3 y la ecuación (2). En el caso Beta, los valores salen de restar a 1.200.000 lo que descuenta cada sistema (272.000 y 12.000). Con base en Carvajal-Salgado y Espinoza-Párraga (2024)."),
    beta: () => apoyo("Distribuidora Beta S.A.: el ahorro que espera y luego se usa", `<div class="versus beta">
        <div><h5>Primer año</h5><div class="pila"><i style="--h:1"></i></div><p><b class="grande">65.000</b> La ley no acepta todavía 260.000 dólares de la pérdida: nace un activo diferido.</p></div>
        <div><h5>Año siguiente</h5><div class="pila"><i style="--h:0"></i></div><p><b class="grande">0</b> Se dan de baja las cuentas, la ley acepta la pérdida y el activo se usa.</p></div></div>`,
      "Dólares. Con base en Carvajal-Salgado y Espinoza-Párraga (2024)."),
    vehiculo: () => apoyo("La distancia entre los libros y la ley, año por año", `<div class="simulador"><div class="brecha"></div>
        <label class="deslizador">Año <input type="range" min="0" max="5" value="3" aria-label="Año del ejemplo"><output></output></label><dl class="lectura"></dl></div>`,
      "Dólares. Valores ilustrativos de la Tabla 4: costo de 30.000 menos el gasto acumulado en cada sistema."),
    peru: () => apoyo("Dos efectos medidos en empresas peruanas", `<div class="g-peru"></div>`, "Datos de Mena Cahuas (2024) y Ríos Reyes y Armas Vasquez (2026). La reducción del patrimonio se dibuja a la izquierda del cero."),
    correlacion: () => apoyo("Relación con el impuesto corriente en 23 empresas industriales", `<div data-barras='${JSON.stringify({ max: 1, dec: 4, items: [{ nombre: "Activos diferidos", val: 0.8061, color: "dif" }, { nombre: "Pasivos diferidos", val: 0.4135, color: "libros" }] })}'></div>`,
      "Correlación; no prueba que uno cause al otro. Datos de Bedoya-Jara et al. (2026)."),
    favorita: () => apoyo("Corporación Favorita: la carga con y sin contribuciones temporales", `<div data-columnas='${JSON.stringify({ unidad: "Porcentaje de la utilidad", dec: 2, sufijo: " %", cats: ["2022", "2024"], ticks: [0, 10, 20, 30], series: [{ nombre: "Impuesto", color: "libros", vals: [20.95, 22.33] }, { nombre: "Con contribuciones temporales", color: "dif", vals: [28.88, 25.21] }] })}'></div>`,
      "Datos de López-Poveda y Gómez-Suárez (2026)."),
    calculo: () => apoyo("UNACEM Ecuador 2024: arma el impuesto paso a paso", `<div class="calculo" aria-live="polite"></div>`, "Miles de dólares. Mismos montos de la Tabla 9; 24.758 y 20.146 son resultados intermedios. Datos de UNACEM Ecuador S.A. (2025)."),
    cascada: () => apoyo("UNACEM Ecuador: cómo se arma el gasto total", `<div class="alterna" role="group" aria-label="Año"><button data-anio="2024" aria-pressed="true">2024</button><button data-anio="2023" aria-pressed="false">2023</button></div><div class="g-cascada"></div>`,
      "Miles de dólares. Mismos montos de la Tabla 10. Datos de UNACEM Ecuador S.A. (2025).")
  };

  /* ---------- Imágenes de ambiente (no forman parte del documento) ---------- */
  const imagen = i => `<figure class="ambiente rv"><img src="${i.src}" alt="${i.alt}" loading="lazy" width="1500" height="1000"><figcaption>${i.pie}</figcaption></figure>`;

  /* ---------- Apartado ---------- */
  function bloques(ap) {
    let p = 0;
    const extra = V.apoyos[ap.id] || {}, img = V.ambiente[ap.id];
    return ap.bloques.map(b => {
      if (b.t === "p") { p++; return `<p id="p-${ap.id}-${p}">${texto(b.html)}</p>` + (extra[p] ? apoyos[extra[p]]() : "") + (img && img.tras === p ? imagen(img) : ""); }
      if (b.t === "tabla") return tabla(b);
      if (b.t === "figura") return figura(b);
      return `<div class="ecuacion" role="math" id="ecuacion-${b.n}"><span>${ecuaciones[b.n]}</span><small>(${b.n})</small></div>`;
    }).join("");
  }

  /* ---------- Referencias ---------- */
  function referencia(r, lugares, conId) {
    const pagina = l => l.pagina ? `#/${l.pagina}/${l.ancla}` : `#/ir/${l.ancla}`;
    return `<li class="ref" ${conId ? `id="${r.id}"` : ""}>
      <span class="ref-anio">${r.anio}</span><div><p class="ref-autor">${r.autores}</p><p class="ref-titulo">${r.titulo}</p>${r.fuente ? `<p class="ref-fuente">${r.fuente}</p>` : ""}
      <a class="ref-url" href="${esc(r.url)}" target="_blank" rel="noopener">${/doi\.org/.test(r.url) ? "DOI: " + r.url.replace("https://doi.org/", "") : r.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] + " (documento original)"}${ico("fuera")}</a>
      ${lugares && lugares.length ? `<p class="ref-lugares">Citada en ${lugares.map(l => `<a href="${pagina(l)}">${l.texto}</a>`).join("")}</p>` : ""}</div></li>`;
  }

  /* ---------- Responsable y video ---------- */
  function leerVideo(url) {
    url = (url || "").trim();
    if (!url) return null;
    const m = url.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})(?![\w-])/);
    if (m) {
      const t = url.match(/[?&](?:t|start)=(\d+)/);
      return { tipo: "youtube", id: m[1], inicio: t ? t[1] : "" };
    }
    if (/\.(mp4|webm|ogg)$/i.test(url) && !/^javascript:/i.test(url)) return { tipo: "archivo", src: url };
    return { tipo: "invalido" };
  }

  function video(sec, cfg) {
    const v = leerVideo(cfg.video);
    const barra = `<header><h3>Video explicativo</h3><span>Sección ${sec.num}</span></header>`;
    if (!v || v.tipo === "invalido") return `<section class="video" aria-label="Video explicativo">${barra}<div class="pantalla pendiente">${ico("video")}<b>Video pendiente de incorporar</b><span>${v ? "El enlace guardado no es de YouTube ni de un archivo de video." : "Aquí se reproducirá la explicación de esta sección."}</span></div></section>`;
    if (v.tipo === "archivo") return `<section class="video" aria-label="Video explicativo">${barra}<video class="pantalla" controls preload="metadata" src="${esc(v.src)}"></video></section>`;
    return `<section class="video" aria-label="Video explicativo">${barra}<div class="pantalla"><button class="reproducir" data-yt="${v.id}" data-inicio="${v.inicio}">${ico("video")}<b>Reproducir video</b><span>${esc(sec.titulo)}</span></button></div>
      <a class="fuera" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir en YouTube${ico("fuera")}</a></section>`;
  }

  const ficha = (sec, cfg, edita) => `<section class="ficha" aria-label="Responsable de la investigación">
      <div class="retrato">${cfg.foto ? `<img src="${esc(cfg.foto)}" alt="Fotografía de ${esc(cfg.responsable || "la persona responsable")}">` : ico("persona")}</div>
      <p class="rol">Responsable de la investigación</p><h3 class="${cfg.responsable ? "" : "falta"}">${esc(cfg.responsable) || "Nombre por asignar"}</h3><p class="ficha-sec">Sección ${sec.num}. ${sec.titulo}</p>
      ${edita ? `<a class="boton suave" href="#/gestion/g-${sec.id}">${ico("editar")}Editar ficha y video</a>` : ""}</section>`;

  /* ---------- Activación de lo interactivo ---------- */
  function activar(raiz) {
    const $ = (s, f) => raiz.querySelectorAll(s).forEach(f);
    $("[data-figura]", el => { const d = V.figuras[el.dataset.figura]; G[d.tipo](el, d); });
    $("[data-barras]", el => G.barras(el, JSON.parse(el.dataset.barras)));
    $("[data-columnas]", el => G.columnas(el, JSON.parse(el.dataset.columnas)));
    $(".g-peru", el => G.rango(el, [
      { nombre: "Patrimonio:", texto: "se redujo entre 5,97 % y 7,20 % (186 compañías, 2017–2021)", a: -7.2, b: -5.97, color: "libros" },
      { nombre: "Utilidad antes de impuestos:", texto: "incidencia de entre −1,53 % y 3,11 % (51 empresas, 2022–2024)", a: -1.53, b: 3.11, color: "ley" }], -8, 4, [-8, -4, 0, 4]));
    $(".g-cascada", el => {
      const botones = el.parentElement.querySelectorAll("[data-anio]");
      const ver = a => { G.cascada(el, V.gasto[a]); botones.forEach(b => b.setAttribute("aria-pressed", b.dataset.anio === a)); };
      botones.forEach(b => b.onclick = () => ver(b.dataset.anio)); ver("2024");
    });
    $(".simulador", el => {
      const d = V.vehiculo, r = el.querySelector("input"), marcar = G.brecha(el.querySelector(".brecha"), d, { anio: 3 });
      const ver = () => {
        const a = +r.value, dif = d.ley[a] - d.libros[a];
        el.querySelector("output").textContent = a ? "Año " + a : "Compra";
        el.querySelector("dl").innerHTML = [["Valor en libros", d.libros[a]], ["Base fiscal", d.ley[a]], ["Diferencia acumulada", dif], ["Activo diferido (25 %)", dif * d.tarifa]].map(([k, v]) => `<div><dt>${k}</dt><dd>${num(v)}</dd></div>`).join("");
        marcar(a);
        raiz.querySelectorAll("#tabla-4 tbody tr").forEach((f, i) => f.classList.toggle("activa", i + 1 === a));
      };
      r.oninput = ver; ver();
    });
    $(".calc", f => {
      const calc = () => {
        const v = n => parseFloat(f[n].value), l = v("libros"), b = v("base"), t = v("tarifa"), out = f.querySelector("output");
        if ([l, b, t].some(x => isNaN(x) || x < 0) || t > 100) { out.innerHTML = "<span>Completa los tres valores con números positivos y una tarifa de hasta 100 %.</span>"; return; }
        const dif = l - b, bien = f.tipo.value === "activo", dec = x => Number.isInteger(Math.round(x * 100) / 100) ? 0 : 2;
        if (!dif) { out.innerHTML = "<b>Sin impuesto diferido</b><span>El valor en libros y la base fiscal coinciden.</span>"; return; }
        const pasivo = bien === dif > 0, imp = Math.abs(dif) * t / 100;
        out.innerHTML = `<small>${pasivo ? "Diferencia imponible" : "Diferencia deducible"}: ${num(Math.abs(dif), dec(dif))}</small><b>${pasivo ? "Pasivo" : "Activo"} diferido: ${num(imp, dec(imp))}</b><span>${pasivo ? "Se pagará más después." : "Se pagará menos después, si habrá ganancias para usarlo."}</span>`;
      };
      f.oninput = calc; f.onsubmit = e => e.preventDefault();
      f.querySelectorAll("[data-ej]").forEach(b => b.onclick = () => { [f.tipo.value, f.libros.value, f.base.value, f.tarifa.value] = b.dataset.ej.split(","); calc(); });
      calc();
    });
    $(".camino button", b => b.onclick = () => {
      const c = b.closest(".camino"), r = b.parentElement.dataset.r;
      c.dataset.rama = c.dataset.rama === r ? "" : r;
      c.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.parentElement.dataset.r === c.dataset.rama));
    });
    $("[data-vista]", b => b.onclick = () => {
      const p = b.closest(".pieza"), t = b.dataset.vista === "tarjetas";
      p.querySelector(".tarjetas").hidden = !t; p.querySelector(".desliza").hidden = t;
      p.querySelectorAll("[data-vista]").forEach(x => x.setAttribute("aria-pressed", x === b));
    });
    $(".filtro", i => i.oninput = () => {
      const p = i.closest(".pieza"), q = plano(i.value); let n = 0;
      p.querySelectorAll("tbody tr").forEach(f => { f.hidden = !plano(f.textContent).includes(q); n += !f.hidden; });
      p.querySelector(".vacio").hidden = n > 0;
    });
    $("[data-yt]", b => b.onclick = () => {
      b.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0${b.dataset.inicio ? "&start=" + b.dataset.inicio : ""}" title="Video explicativo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    });
  }

  const plano = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  return { texto, bloques, referencia, video, ficha, activar, leerVideo, plano, ico, esc, usadas };
})();
