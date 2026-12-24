/* Citas: enlaza cada cita del texto con su referencia y clasifica la bibliografía por sección.
   La clasificación no está escrita a mano: se obtiene leyendo párrafos, tablas y notas. */
window.Citas = (() => {
  const refs = window.REFERENCIAS;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const formas = {}; // texto de la cita -> { año: referencia }

  refs.forEach((r, i) => {
    r.id = "ref-" + (i + 1);
    let forma;
    if (!r.autores.includes(",")) {
      forma = /S\.A\.$/.test(r.autores) ? r.autores : r.autores.replace(/\.$/, "");
      r.institucion = true;
    } else {
      const partes = r.autores.split(/,\s*(?:&amp;\s*)?/);
      const apellidos = partes.filter((_, k) => k % 2 === 0);
      forma = apellidos.length === 1 ? apellidos[0]
        : apellidos.length === 2 ? apellidos.join("|") : apellidos[0] + " et al.";
    }
    (formas[forma] = formas[forma] || {})[r.anio] = r;
  });

  const alternativas = Object.keys(formas).sort((a, b) => b.length - a.length)
    .map(f => f.includes("|") ? f.split("|").map(esc).join(" (?:y|&amp;) ") : esc(f));
  const re = new RegExp(`(?<![\\wÀ-ÿ-])(${alternativas.join("|")})(,? \\(?)(\\d{4}(?:, \\d{4})*)(\\)?)`, "g");
  const clave = t => t.replace(/ (?:y|&amp;) (?=[A-ZÁÉÍÓÚ])/, m => formas[t] ? m : "|");

  function enlazar(html, alCitar) {
    return html.replace(re, (todo, forma, sep, anios, cierre) => {
      const grupo = formas[forma] || formas[clave(forma)];
      const lista = anios.split(", ");
      if (!grupo || lista.some(a => !grupo[a])) return todo;
      const par = sep.includes("(") ? cierre : "";
      return lista.map((a, k) => {
        const r = grupo[a];
        if (alCitar) alCitar(r);
        const texto = (k ? "" : forma + sep) + a + (k === lista.length - 1 ? par : "");
        return `<a class="cita" href="#/bibliografia/${r.id}" data-ref="${r.id}">${texto}</a>`;
      }).join(", ") + (par ? "" : cierre);
    });
  }

  /* mapa: sección -> Map(referencia -> [lugares donde aparece]) */
  const porSeccion = {};
  window.CONTENIDO.forEach(sec => {
    const mapa = porSeccion[sec.id] = new Map();
    sec.apartados.forEach(ap => {
      const anotar = lugar => r => {
        if (!mapa.has(r)) mapa.set(r, []);
        if (!mapa.get(r).some(l => l.texto === lugar.texto)) mapa.get(r).push(lugar);
      };
      ap.bloques.forEach(b => {
        if (b.t === "p") enlazar(b.html, anotar({ texto: ap.num ? "Apartado " + ap.num : "Texto", ancla: ap.id }));
        if (b.t === "tabla" || b.t === "figura") {
          const lugar = { texto: (b.t === "tabla" ? "Tabla " : "Figura ") + b.n, ancla: b.t + "-" + b.n };
          enlazar(b.nota || "", anotar(lugar));
          (b.filas || []).flat().forEach(c => enlazar(c, anotar(lugar)));
        }
      });
    });
  });

  return { enlazar, porSeccion, refs, buscar: id => refs.find(r => r.id === id) };
})();
