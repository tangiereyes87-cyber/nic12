/* Zona de práctica: resúmenes, preguntas, juego, tarjetas, mapa y simulador de la tasa. No guarda nada. */
window.Practica = (() => {
  const P = window.PRACTICA, { num } = window.Graficos;
  const enlace = ap => `<a href="#/ir/${ap}">Repasar el apartado ${ap.replace("-", ".")}</a>`;
  const mezclar = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Series de preguntas: cada opción es { t, ok } */
  const deSeccion = id => mezclar(P.preguntas[id]).map(p => ({ ...p, op: mezclar(p.o.map((t, i) => ({ t, ok: !i }))) }));
  const series = {
    juego: () => mezclar(P.juego.casos).map(p => ({ ...p, op: P.juego.opciones.map((t, i) => ({ t, ok: i === p.c })) })),
    reto: () => mezclar(Object.keys(P.preguntas).flatMap(deSeccion)).slice(0, 10)
  };

  const esencial = id => `<section class="esencial"><h2>Lo esencial</h2><ul>${P.esencial[id].map(([t, ap]) => `<li><a href="#/ir/${ap}"><span>${t}</span><small>Apartado ${ap.replace("-", ".")}</small></a></li>`).join("")}</ul></section>`;
  const cuestionario = (id, n) => `<section class="practica"><h2>Pon a prueba la sección ${n}</h2><p>Cuatro preguntas cortas. Al responder sabrás por qué.</p><div class="serie" data-serie="${id}"></div><a class="mas-practica" href="#/practica">Ir a la zona de práctica</a></section>`;
  const invitacion = () => `<section class="invita"><div><h2>Aprende jugando</h2><p>Un juego, tarjetas, un mapa y un reto de diez preguntas sobre la NIC 12.</p></div><a class="boton" href="#/practica">Ir a la zona de práctica</a></section>`;

  const pagina = () => `<div class="contenido centro zona"><header class="cab-simple"><h1>Zona de práctica</h1><p>Toca, prueba y equivócate sin miedo: nada se guarda ni se envía.</p></header>
    <section class="practica" id="juego"><h2>¿Activo, pasivo o ninguno?</h2><p>Lee cada situación y decide qué impuesto diferido aparece.</p><div class="serie" data-serie="juego"></div></section>
    <section id="mapa"><h2>Explora el mapa</h2><p>Toca un concepto para ver qué significa.</p>
      <div class="explora"><div class="explora-nodos">${P.mapa.map((m, i) => `<button data-nodo="${i}" aria-pressed="${!i}" style="--n:${m.n}">${m.t}</button>`).join("")}</div><div class="explora-panel" aria-live="polite"></div></div></section>
    <section id="tasa"><h2>Arma la tasa de UNACEM Ecuador</h2><p>Marca qué gastos de 2024 cuentas y mira cómo cambia el porcentaje.</p>
      <div class="tasa"><fieldset><legend>Miles de dólares</legend>${P.tasa.partes.map(([t, v, s], i) => `<label><input type="checkbox" data-parte="${i}" ${s ? "checked" : ""}><span>${t}</span><b>${num(v)}</b></label>`).join("")}</fieldset>
        <div class="tasa-res"><output></output><div class="tasa-barra" aria-hidden="true"><i></i><em></em></div><small>La marca señala la tarifa general del 25 %.</small><p></p></div></div>
      <p class="nota">Montos de UNACEM Ecuador S.A. (2025), los mismos de la <a href="#/ir/tabla-10">Tabla 10</a>. Utilidad antes del impuesto: 20.957.</p></section>
    <section id="tarjetas"><h2>Tarjetas de conceptos</h2><p>Piensa la respuesta y toca la tarjeta para comprobarla.</p><button class="boton suave" data-barajar>Mezclar tarjetas</button><div class="mazo"></div></section>
    <section class="practica" id="reto"><h2>Reto final</h2><p>Diez preguntas al azar de las cuatro secciones.</p><div class="serie" data-serie="reto"></div></section></div>`;

  function serie(el) {
    const clave = el.dataset.serie, nueva = series[clave] || (() => deSeccion(clave));
    let lista, i, bien;
    const inicio = () => { lista = nueva(); i = 0; bien = 0; };
    const enfocar = () => el.querySelector("[tabindex]").focus({ preventScroll: true });
    function pregunta(foco) {
      const p = lista[i];
      el.innerHTML = `<div class="serie-cab"><span>Pregunta ${i + 1} de ${lista.length}</span><span>Aciertos: ${bien}</span></div><div class="serie-via" aria-hidden="true"><i style="width:${i / lista.length * 100}%"></i></div>
        <p class="serie-q" tabindex="-1">${p.q}</p><div class="serie-op">${p.op.map((o, k) => `<button data-op="${k}">${o.t}</button>`).join("")}</div><div class="serie-r" aria-live="polite"></div>`;
      el.querySelectorAll("[data-op]").forEach(b => b.onclick = () => responder(+b.dataset.op));
      if (foco) enfocar();
    }
    function responder(k) {
      const p = lista[i], ok = p.op[k].ok; bien += ok;
      el.querySelectorAll("[data-op]").forEach((b, j) => { b.disabled = true; if (p.op[j].ok) { b.className = "si"; b.innerHTML += "<small>Correcta</small>"; } else if (j === k) { b.className = "no"; b.innerHTML += "<small>Tu respuesta</small>"; } });
      el.querySelector(".serie-cab span:last-child").textContent = `Aciertos: ${bien}`;
      el.querySelector(".serie-via i").style.width = (i + 1) / lista.length * 100 + "%";
      el.querySelector(".serie-r").innerHTML = `<p><b>${ok ? "¡Correcto!" : "Todavía no."}</b> ${p.r}</p>${enlace(p.ap)}<button class="boton">${i + 1 < lista.length ? "Siguiente pregunta" : "Ver mi resultado"}</button>`;
      const s = el.querySelector(".serie-r .boton"); s.onclick = () => { i++; i < lista.length ? pregunta(true) : final(); }; s.focus({ preventScroll: true });
    }
    function final() {
      const t = bien / lista.length;
      el.innerHTML = `<div class="serie-fin"><b style="--p:${t * 100}%"><span>${bien}/${lista.length}</span></b><div><p class="serie-q" tabindex="-1">${t === 1 ? "¡Perfecto! Dominas este tema." : t >= 0.6 ? "¡Muy bien! Ya casi lo tienes." : "Buen comienzo. Repasa y vuelve a intentarlo."}</p><button class="boton">Intentar de nuevo</button></div></div>`;
      el.querySelector("button").onclick = () => { inicio(); pregunta(true); }; enfocar();
    }
    inicio(); pregunta(false);
  }

  function activar(raiz) {
    raiz.querySelectorAll(".serie").forEach(serie);
    const nodos = raiz.querySelectorAll("[data-nodo]");
    if (nodos.length) {
      const panel = raiz.querySelector(".explora-panel");
      const ver = i => { const m = P.mapa[i]; panel.innerHTML = `<h3>${m.t}</h3><p>${m.d}</p>${enlace(m.ap)}`; nodos.forEach((b, j) => b.setAttribute("aria-pressed", i === j)); };
      nodos.forEach((b, i) => b.onclick = () => ver(i)); ver(0);
    }
    const mazo = raiz.querySelector(".mazo");
    if (mazo) {
      const repartir = l => {
        mazo.innerHTML = l.map(([t, d]) => `<button class="carta" aria-expanded="false"><span class="carta-in"><span class="cara"><b>${t}</b><small>Toca para ver qué es</small></span><span class="cara dorso" aria-hidden="true"><small>${t}</small>${d}</span></span></button>`).join("");
        mazo.querySelectorAll(".carta").forEach(c => c.onclick = () => { const v = c.classList.toggle("vuelta"); c.setAttribute("aria-expanded", v); c.querySelector(".dorso").setAttribute("aria-hidden", !v); });
      };
      repartir(P.tarjetas); raiz.querySelector("[data-barajar]").onclick = () => repartir(mezclar(P.tarjetas));
    }
    const tasa = raiz.querySelector(".tasa");
    if (tasa) {
      const cajas = [...tasa.querySelectorAll("input")], max = 40;
      tasa.querySelector("em").style.left = 25 / max * 100 + "%";
      const calc = () => {
        const si = cajas.map(c => c.checked), suma = P.tasa.partes.reduce((s, p, i) => s + (si[i] ? p[1] : 0), 0), t = suma / P.tasa.utilidad * 100, clave = si.map(Number).join("");
        tasa.querySelector("output").textContent = num(t, 2) + " %";
        tasa.querySelector(".tasa-barra i").style.width = Math.max(0, Math.min(100, t / max * 100)) + "%";
        tasa.querySelector(".tasa-res p").textContent = clave === "11000" ? "Es la tasa que informa la empresa: impuesto corriente más el de años anteriores." : clave === "11111" ? "Es la tasa sobre el gasto total: cuenta todo lo que llega al resultado." : clave === "11011" ? "Sin la contribución temporal, la tasa queda muy cerca de la tarifa general." : "Prueba a marcar todo o solo los dos primeros y compara.";
      };
      cajas.forEach(c => c.onchange = calc); calc();
    }
  }
  return { esencial, cuestionario, invitacion, pagina, activar };
})();
