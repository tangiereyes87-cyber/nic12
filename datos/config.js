/* CONFIGURACIÓN CENTRAL
   Datos de portada, responsables, fotografías y videos.
   Puedes editar este archivo a mano o usar la página «Gestión» del sitio
   y reemplazarlo por el config.js que se descarga desde allí.

   foto / imagen: ruta dentro de «medios/» (por ejemplo "medios/ana.jpg") o dirección web.
   fondo: imagen que se ve detrás de todas las páginas ("" = sin imagen).
   video: enlace de YouTube, o ruta de un archivo de video ("medios/seccion1.mp4"). */
window.CONFIG = {
  modoEdicion: true,
  fondo: "imagenes/seccion-1a.jpg",
  portada: {
    universidad: "Universidad Técnica de Machala",
    carrera: "Contabilidad y Auditoría",
    asignatura: "Contabilidad III",
    docente: "Ing. Com. Ronald Eugenio Ramón Guanuche",
    periodo: "3er Semestre D2",
    integrantes: ["Armijos Armijos David Leandro", "Chapa Reyes Tangie Julieth", "Pereira Girón Jorge Alberto", "Zumba Cevallos Helen Juleysi"],
    imagen: ""
  },
  secciones: {
    "seccion-1": { responsable: "Zumba Cevallos Helen Juleysi", foto: "medios/foto-1.jpg", video: "", imagen: "" },
    "seccion-2": { responsable: "Pereira Girón Jorge Alberto", foto: "medios/foto-2.jpg", video: "", imagen: "" },
    "seccion-3": { responsable: "Armijos Armijos David Leandro", foto: "medios/foto-3.jpg", video: "", imagen: "" },
    "seccion-4": { responsable: "Chapa Reyes Tangie Julieth", foto: "medios/foto-4.jpg", video: "", imagen: "" }
  }
};
