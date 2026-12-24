/* Gestión centralizada de portada, responsables, fotografías y videos.
   Los cambios se guardan en este navegador; «Descargar config.js» los hace definitivos para todos. */
window.Gestion = (() => {
  const CLAVE = "nic12-config", { esc, leerVideo } = window.Componentes;
  const base = window.CONFIG, copia = o => JSON.parse(JSON.stringify(o));
  const llenos = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v && v.length)); // lo vacio no tapa config.js
  /* La edicion solo existe en la computadora del grupo; en el enlace publico nunca aparece. ?publico muestra la vista de visitante */
  const edita = !!base.modoEdicion && ['localhost', '127.0.0.1', ''].includes(location.hostname) && !location.search.includes('publico');
  let cfg = copia(base);
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE) || "null");
    if (g && edita) {
      if (typeof g.fondo === "string") cfg.fondo = g.fondo;
      Object.assign(cfg.portada, llenos(g.portada));
      Object.keys(cfg.secciones).forEach(k => Object.assign(cfg.secciones[k], llenos((g.secciones || {})[k])));
    }
  } catch { /* sin almacenamiento: se usa config.js */ }

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(cfg)); return true; } catch { return false; }
  }
  const leer = r => r.split("/").reduce((o, k) => o[k], cfg);
  const poner = (r, v) => { const k = r.split("/"), u = k.pop(); k.reduce((o, x) => o[x], cfg)[u] = v; };

  const campo = (ruta, etiqueta, ej = "", ayuda = "") => `<label>${etiqueta}<input type="text" data-ruta="${ruta}" value="${esc(leer(ruta))}" placeholder="${ej}">${ayuda ? `<small>${ayuda}</small>` : ""}<small class="aviso" hidden></small></label>`;
  const imagen = (ruta, etiqueta) => `<div class="g-img" data-img="${ruta}"><div class="muestra"></div><div><b>${etiqueta}</b>
      <div class="g-acciones"><label class="boton suave">Elegir imagen<input type="file" accept="image/*" hidden></label><button type="button" class="boton suave" data-quitar>Quitar</button></div><small class="aviso" hidden></small></div></div>`;

  const pagina = () => `<div class="contenido gestion"><header class="cab-simple"><h1>Gestión del sitio</h1>
      <p>Completa aquí la portada, los responsables, las fotografías y los videos. Los cambios se guardan solos en este navegador.</p></header>
    <div class="g-barra"><span class="estado" role="status">Sin cambios nuevos</span><button class="boton" data-descargar>Descargar config.js</button><button class="boton suave" data-restaurar>Descartar cambios</button></div>
    <p class="g-nota">Para que todos los visitantes vean los datos, descarga <code>config.js</code> y reemplaza con él el archivo que está en la carpeta <code>datos</code>.</p>
    <label class="g-check"><input type="checkbox" data-publicar> Ocultar esta página y los botones de edición en el archivo descargado (versión para entregar)</label>
    <section class="g-bloque" id="g-portada"><h2>Portada</h2><div class="g-campos">
      ${campo("portada/universidad", "Universidad")}${campo("portada/carrera", "Carrera")}${campo("portada/asignatura", "Asignatura")}${campo("portada/docente", "Docente")}${campo("portada/periodo", "Período académico")}
      <label class="ancho">Integrantes<textarea data-integrantes rows="4" placeholder="Un nombre por línea">${esc(cfg.portada.integrantes.join("\n"))}</textarea></label></div>
      ${imagen("portada/imagen", "Fotografía de fondo de la portada")}</section>
    ${window.CONTENIDO.filter(s => s.num).map(s => `<section class="g-bloque" id="g-${s.id}"><h2>Sección ${s.num}. ${s.titulo}</h2><div class="g-campos">
      ${campo(`secciones/${s.id}/responsable`, "Nombre completo del responsable")}
      ${campo(`secciones/${s.id}/video`, "Enlace del video", "https://www.youtube.com/watch?v=…", "YouTube, o un archivo de la carpeta medios (medios/seccion.mp4).")}</div>
      <div class="g-imgs">${imagen(`secciones/${s.id}/foto`, "Fotografía del responsable")}${imagen(`secciones/${s.id}/imagen`, "Imagen de cabecera (sustituye la actual)")}</div>
      <a href="#/${s.id}">Ver la sección ${s.num}</a></section>`).join("")}</div>`;

  function reducir(archivo, lado) {
    return new Promise((ok, mal) => {
      const img = new Image(), u = URL.createObjectURL(archivo);
      img.onerror = () => { URL.revokeObjectURL(u); mal(); };
      img.onload = () => {
        const e = Math.min(1, lado / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * e); c.height = Math.round(img.height * e);
        const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); ok(c.toDataURL("image/jpeg", 0.84));
      };
      img.src = u;
    });
  }

  function activar(raiz) {
    const estado = raiz.querySelector(".estado");
    const salvar = () => {
      const ok = guardar();
      estado.textContent = ok ? "Cambios guardados en este navegador" : "No caben más imágenes en el navegador: descarga config.js para no perder los cambios";
      estado.classList.toggle("mal", !ok);
    };
    raiz.querySelectorAll("[data-ruta]").forEach(i => i.oninput = () => {
      poner(i.dataset.ruta, i.value.trim());
      if (i.dataset.ruta.endsWith("video")) {
        const v = leerVideo(i.value), a = i.parentElement.querySelector(".aviso");
        a.hidden = !v || v.tipo !== "invalido"; a.textContent = "No reconozco este enlace. Copia la dirección completa del video de YouTube.";
      }
      salvar();
    });
    raiz.querySelector("[data-integrantes]").oninput = e => { cfg.portada.integrantes = e.target.value.split("\n").map(s => s.trim()).filter(Boolean); salvar(); };
    raiz.querySelectorAll("[data-img]").forEach(b => {
      const ruta = b.dataset.img, aviso = b.querySelector(".aviso");
      const ver = () => { const v = leer(ruta); b.querySelector(".muestra").innerHTML = v ? `<img src="${esc(v)}" alt="">` : ""; b.querySelector("[data-quitar]").hidden = !v; };
      b.querySelector("input").onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        aviso.hidden = true;
        try { poner(ruta, await reducir(f, ruta.endsWith("foto") ? 640 : 1600)); ver(); salvar(); }
        catch { aviso.hidden = false; aviso.textContent = "No se pudo leer la imagen. Prueba con un archivo JPG o PNG."; }
        e.target.value = "";
      };
      b.querySelector("[data-quitar]").onclick = () => { poner(ruta, ""); ver(); salvar(); };
      ver();
    });
    raiz.querySelector("[data-descargar]").onclick = () => {
      const datos = { ...copia(cfg), modoEdicion: !raiz.querySelector("[data-publicar]").checked };
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["/* Configuración central generada desde la página Gestión.\n   Para volver a editar desde el sitio, cambia modoEdicion a true. */\nwindow.CONFIG = " + JSON.stringify(datos, null, 2) + ";\n"], { type: "text/javascript" }));
      a.download = "config.js"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      estado.textContent = "config.js descargado: colócalo en la carpeta datos";
    };
    raiz.querySelector("[data-restaurar]").onclick = () => {
      if (!confirm("Se borrarán los cambios guardados en este navegador y se volverá a los datos de config.js. ¿Continuar?")) return;
      localStorage.removeItem(CLAVE); cfg = copia(base); window.dispatchEvent(new HashChangeEvent("hashchange"));
    };
  }

  const ponerFondo = v => { cfg.fondo = v; return guardar(); };

  return { ponerFondo, reducir, get cfg() { return cfg; }, edita, pagina, activar };
})();
