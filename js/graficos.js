/* Gráficos SVG propios, sin dependencias. Se redibujan según el ancho disponible. */
window.Graficos = (() => {
  const num = (n, dec = 0) => (n < 0 ? "−" : "") + Math.abs(n).toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const tono = c => `var(--${c})`;

  function lienzo(el, dibujar) {
    let ancho = 0;
    const pintar = forzar => {
      const w = Math.round(el.clientWidth);
      if (!w || (w === ancho && !forzar)) return;
      ancho = w;
      el.innerHTML = dibujar(w);
    };
    pintar();
    new ResizeObserver(() => pintar()).observe(el);
    return () => pintar(true);
  }

  // Barra con extremo de datos redondeado y base recta
  function barra(x, yBase, yVal, w) {
    const h = Math.abs(yVal - yBase), r = Math.min(4, h, w / 2), s = yVal < yBase ? 1 : -1;
    if (h < 0.5) return `M${x} ${yBase}h${w}`;
    return `M${x} ${yBase}V${yVal + s * r}Q${x} ${yVal} ${x + r} ${yVal}H${x + w - r}Q${x + w} ${yVal} ${x + w} ${yVal + s * r}V${yBase}Z`;
  }

  function lineas(texto, max) {
    const out = [""];
    texto.split(" ").forEach(p => {
      const u = out[out.length - 1];
      if (u && (u + " " + p).length > max) out.push(p); else out[out.length - 1] = u ? u + " " + p : p;
    });
    return out;
  }

  const leyenda = series => series.length < 2 ? "" :
    `<ul class="leyenda">${series.map(s => `<li><i style="background:${tono(s.color)}"></i>${s.nombre}</li>`).join("")}</ul>`;

  function columnas(el, d) {
    const f = v => num(v, d.dec || 0) + (d.sufijo || "");
    el.innerHTML = `${leyenda(d.series)}<p class="unidad">${d.unidad}</p><div class="lienzo"></div>`;
    lienzo(el.querySelector(".lienzo"), w => {
      const H = 320, m = { t: 26, r: 4, b: 62, l: 48 };
      const min = Math.min(...d.ticks), max = Math.max(...d.ticks);
      const y = v => m.t + (max - v) / (max - min) * (H - m.t - m.b);
      const banda = (w - m.l - m.r) / d.cats.length, n = d.series.length;
      const bw = Math.min(n === 2 ? 42 : n > 2 ? 36 : 44, (banda * 0.8 - (n - 1) * 2) / n);
      const etiqueta = n === 1 || bw >= 32;
      let s = d.ticks.map(t => `<line class="${t ? "rejilla" : "eje"}" x1="${m.l}" x2="${w - m.r}" y1="${y(t)}" y2="${y(t)}"/><text class="marca" x="${m.l - 8}" y="${y(t) + 4}" text-anchor="end">${num(t)}</text>`).join("");
      d.cats.forEach((c, i) => {
        const cx = m.l + banda * (i + 0.5), x0 = cx - (n * bw + (n - 1) * 2) / 2;
        d.series.forEach((se, k) => {
          const v = se.vals[i], x = x0 + k * (bw + 2), yy = y(v);
          s += `<g class="dato" tabindex="0" role="img" aria-label="${esc(c)}, ${esc(se.nombre)}: ${f(v)}" data-tip="${esc(`<b>${f(v)}</b>${se.nombre} · ${c}`)}">
            <rect x="${x - 1}" y="${m.t}" width="${bw + 2}" height="${H - m.t - m.b}" fill="transparent"/>
            <path class="${v < 0 ? "baja" : "sube"}" style="--i:${i * n + k}" d="${barra(x, y(0), yy, bw)}" fill="${tono(se.color)}"/>
            ${etiqueta ? `<text class="valor" x="${x + bw / 2}" y="${v < 0 ? yy + 15 : yy - 7}" text-anchor="middle">${num(v, d.dec || 0)}</text>` : ""}</g>`;
        });
        s += lineas(c, Math.max(8, Math.floor(banda / 7))).map((l, k) => `<text class="cat" x="${cx}" y="${H - m.b + 20 + k * 14}" text-anchor="middle">${l}</text>`).join("");
      });
      return `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}">${s}</svg>`;
    });
  }

  function barras(el, d) {
    el.innerHTML = `<div class="barras">${d.items.map((it, i) => `
      <div class="barra-fila" tabindex="0" data-tip="${esc(`<b>${num(it.val, d.dec || 0)}${d.sufijo || ""}</b>${it.nombre}`)}">
        <span>${it.nombre}</span><div class="pista"><i style="--v:${it.val / d.max};--i:${i};background:${tono(it.color || "libros")}"></i></div><b>${num(it.val, d.dec || 0)}${d.sufijo || ""}</b>
      </div>`).join("")}</div>`;
  }

  /* La distancia entre los libros y la ley: líneas de valor en libros y base fiscal */
  function brecha(el, d, op = {}) {
    let anio = op.anio ?? null;
    const redibujar = lienzo(el, w => {
      const H = op.alto || 300, m = op.margen || { t: 24, r: 24, b: 36, l: 52 };
      const n = d.libros.length - 1, max = 30000;
      const x = i => m.l + i / n * (w - m.l - m.r), y = v => m.t + (1 - v / max) * (H - m.t - m.b);
      const ruta = a => a.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join("");
      const area = ruta(d.ley) + d.libros.map((v, i) => [v, i]).reverse().map(([v, i]) => `L${x(i)} ${y(v)}`).join("") + "Z";
      let s = "";
      if (!op.portada) s += [0, 10000, 20000, 30000].map(t => `<line class="${t ? "rejilla" : "eje"}" x1="${m.l}" x2="${w - m.r}" y1="${y(t)}" y2="${y(t)}"/><text class="marca" x="${m.l - 8}" y="${y(t) + 4}" text-anchor="end">${num(t)}</text>`).join("");
      s += `<path class="brecha-area" d="${area}"/>`;
      s += d.libros.map((v, i) => v === d.ley[i] ? "" : `<line class="brecha-tramo${anio === i ? " activo" : ""}" x1="${x(i)}" x2="${x(i)}" y1="${y(d.ley[i]) + 7}" y2="${y(v) - 7}"/>`).join("");
      s += `<path class="linea" pathLength="1" d="${ruta(d.ley)}" stroke="var(--ley)"/><path class="linea" pathLength="1" d="${ruta(d.libros)}" stroke="var(--libros)"/>`;
      d.libros.forEach((v, i) => {
        const dif = d.ley[i] - v;
        s += `<g class="dato" ${op.portada ? "" : `tabindex="0"`} data-tip="${esc(`<b>${i ? "Año " + i : "Compra"}</b>Valor en libros: ${num(v)}<br>Base fiscal: ${num(d.ley[i])}<br>Diferencia: ${num(dif)}<br>Activo diferido: ${num(dif * d.tarifa)}`)}">
          <rect x="${x(i) - 24}" y="0" width="48" height="${H}" fill="transparent"/>
          <circle cx="${x(i)}" cy="${y(d.ley[i])}" r="${anio === i ? 7 : 4.5}" fill="var(--ley)"/><circle cx="${x(i)}" cy="${y(v)}" r="${anio === i ? 7 : 4.5}" fill="var(--libros)"/></g>
          <text class="cat" x="${x(i)}" y="${H - 10}" text-anchor="middle">${i ? (w < 480 ? i : "Año " + i) : (w < 480 ? "0" : "Compra")}</text>`;
      });
      const xt = x(3) + 14, k = w < 480 ? 2 : 1; // en pantallas estrechas el rótulo baja un año
      s += `<text class="rotulo" x="${x(1) + 14}" y="${y(24000) - 12}">Base fiscal</text><text class="rotulo" x="${x(k) - 14}" y="${y(d.libros[k]) + (k === 1 ? 24 : 14)}" text-anchor="end">Valor en libros</text>`;
      if (op.portada && w >= 480) s += `<text class="rotulo dif" x="${xt}" y="${y(4600)}">Diferencia</text>`;
      return `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" role="img" aria-label="Valor en libros y base fiscal de un vehículo de 30.000 dólares durante cinco años">${s}</svg>`;
    });
    return a => { anio = a; redibujar(); };
  }

  function cascada(el, filas) {
    let suma = 0;
    const pasos = filas.map(([nombre, v, total]) => {
      const ini = total ? 0 : suma, fin = total ? v : suma + v;
      if (!total) suma = fin;
      return { nombre, v, ini, fin, total };
    });
    const max = Math.max(...pasos.map(p => Math.max(p.ini, p.fin))) * 1.02;
    el.innerHTML = `<div class="barras cascada">${pasos.map((p, i) => {
      const a = Math.min(p.ini, p.fin) / max * 100, b = Math.abs(p.fin - p.ini) / max * 100;
      return `<div class="barra-fila${p.total ? " total" : ""}" tabindex="0" data-tip="${esc(`<b>${num(p.v)}</b>${p.nombre} (miles de dólares)`)}"><span>${p.nombre}</span>
        <div class="pista"><i style="margin-left:${a}%;width:max(2px,${b}%);--v:1;--i:${i};background:${tono(p.total ? "libros" : p.v < 0 ? "dif" : "ley")}"></i></div><b>${num(p.v)}</b></div>`;
    }).join("")}</div>`;
  }

  function rango(el, filas, ini, fin, marcas) {
    const p = v => (v - ini) / (fin - ini) * 100;
    el.innerHTML = `<div class="rango">${filas.map(f => `<div class="rango-fila" tabindex="0" data-tip="${esc(`<b>${f.texto}</b>${f.nombre}`)}">
        <p><b>${f.nombre}</b> ${f.texto}</p>
        <div class="rango-pista">${marcas.map(v => `<s style="left:${p(v)}%" class="${v ? "" : "cero"}"></s>`).join("")}<i style="left:${p(f.a)}%;width:${p(f.b) - p(f.a)}%;background:${tono(f.color)}"></i></div></div>`).join("")}
      <div class="rango-eje">${marcas.map(v => `<span style="left:${p(v)}%">${num(v)} %</span>`).join("")}</div></div>`;
  }

  return { columnas, barras, brecha, cascada, rango, num, esc };
})();
