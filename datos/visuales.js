/* Datos de gráficos, diagramas y apoyos visuales. Todas las cifras proceden del documento. */
window.VISUALES = {
  /* Datos de los gráficos originales incrustados en el documento */
  figuras: {
    4: { tipo: "columnas", unidad: "Dólares", cats: ["Año 1", "Año 2", "Año 3", "Año 4", "Año 5"], ticks: [0, 1000, 2000, 3000],
         series: [{ nombre: "Activo diferido", color: "dif", vals: [1000, 2000, 3000, 1500, 0] }] },
    6: { tipo: "barras", max: 1, dec: 3, items: [
         { nombre: "Desgaste → impuesto diferido", val: 0.208 },
         { nombre: "Desgaste → pérdida de valor", val: 0.712 },
         { nombre: "Pérdida de valor → impuesto diferido", val: 0.803 }] },
    7: { tipo: "columnas", unidad: "Número de casos", cats: ["2015", "2016", "2018", "2020", "2023"], ticks: [0, 5, 10, 15],
         series: [{ nombre: "Casos", color: "libros", vals: [9, 10, 12, 13, 14] }] },
    8: { tipo: "columnas", unidad: "Porcentaje", dec: 2, sufijo: " %", cats: ["2023", "2024"], ticks: [0, 10, 20, 30, 40],
         series: [{ nombre: "Tarifa general", color: "ley", vals: [25, 25] },
                  { nombre: "Tasa que informa la empresa", color: "libros", vals: [28.92, 26.88] },
                  { nombre: "Tasa sobre el gasto total", color: "dif", vals: [22.93, 32.13] }] },
    9: { tipo: "columnas", unidad: "Miles de dólares", cats: ["Propiedades, planta y equipo", "Jubilación patronal y desahucio", "Pasivo diferido neto"], ticks: [-2000, 0, 2000, 4000, 6000],
         series: [{ nombre: "2023", color: "ley", vals: [4524, -1031, 3493] },
                  { nombre: "2024", color: "libros", vals: [3934, -1215, 2719] }] }
  },

  momentos: [
    { fecha: "2008", texto: "Ecuador pone fecha al uso de las normas internacionales", ambito: "Ecuador" },
    { fecha: "2010", texto: "Empieza su uso por grupos de empresas", ambito: "Ecuador" },
    { fecha: "2015", texto: "El reglamento reconoce 9 casos de impuesto diferido", ambito: "Ecuador" },
    { fecha: "Ene. 2023", texto: "Rige el cambio sobre alquileres y operaciones similares", ambito: "Mundo" },
    { fecha: "May. 2023", texto: "Excepción por el impuesto mínimo mundial", ambito: "Mundo" },
    { fecha: "2023", texto: "El reglamento llega a 14 casos", ambito: "Ecuador" }
  ],

  usos: { pregunta: "¿Para qué se usa el margen de la norma?", paises: [
    ["Italia", "Suavizar ganancias y evitar mostrar pérdidas"],
    ["Indonesia", "Acompañar maniobras sobre operaciones reales"],
    ["Corea del Sur", "Optimismo de gerentes con exceso de confianza"],
    ["Estados Unidos", "Recuperar activos tras la llegada de fondos"],
    ["Argelia", "Sin efecto sobre la calidad de las ganancias"],
    ["Brasil", "Cambio en la reacción del mercado a los bancos"]] },

  ruta: [
    ["Listar", "Bienes y deudas con su valor en libros y su base fiscal"],
    ["Clasificar", "Separar lo permanente de lo temporario"],
    ["Contrastar", "Ubicar cada diferencia en los casos del reglamento"],
    ["Decidir", "Revisar si habrá ganancias para usar el ahorro"],
    ["Calcular", "Aplicar la tarifa esperada y registrar el efecto"],
    ["Contar", "Explicar en notas la tasa y los saldos"]
  ],

  /* Vehículo de la Tabla 4: costo de 30.000 menos el gasto acumulado en cada sistema */
  vehiculo: { libros: [30000, 20000, 10000, 0, 0, 0], ley: [30000, 24000, 18000, 12000, 6000, 0], tarifa: 0.25 },

  /* Tabla 10 */
  gasto: {
    2024: [["Impuesto corriente", 5628], ["Contribución temporal", 1680], ["Años anteriores", 6], ["Retenciones del exterior", 194], ["Impuesto diferido", -774], ["Gasto total", 6734, true]],
    2023: [["Impuesto corriente", 4167], ["Años anteriores", 2], ["Impuesto diferido", -862], ["Gasto total", 3307, true]]
  },

  cifras: {
    "seccion-1": [
      ["774 mil", "dólares menos de gasto por impuesto en UNACEM Ecuador en 2024, por la parte diferida", "1-1"],
      ["144", "compañías seguidas entre 1992 y 2019 para ver los efectos de la norma", "1-2"],
      ["15 %", "es el pago mínimo por país que busca el impuesto mínimo mundial", "1-3"],
      ["71 %", "de 100 grandes cotizadas europeas consideraba poco importante el efecto del nuevo impuesto", "1-3"]],
    "seccion-2": [
      ["260.000", "dólares de diferencia temporaria en la distribuidora Beta S.A.", "2-2"],
      ["65.000", "dólares de ahorro futuro con una tarifa del 25 %", "2-2"],
      ["3.000", "dólares alcanza el activo diferido del vehículo en el tercer año", "2-3"],
      ["82 %", "de las empresas jóvenes estudiadas redujo a cero el valor de su activo diferido", "2-4"]],
    "seccion-3": [
      ["1.066", "observaciones de compañías alemanas cotizadas entre 2000 y 2022", "3-1"],
      ["1.368", "observaciones de 152 empresas manufactureras de Indonesia", "3-2"],
      ["12–24 %", "sube la probabilidad de volver a reconocer un activo cuando entra un fondo activista", "3-2"],
      ["186", "compañías peruanas analizadas entre 2017 y 2021", "3-3"]],
    "seccion-4": [
      ["9 → 14", "casos admitidos por el reglamento entre 2015 y 2023", "4-1"],
      ["4,94", "veces más posibilidades de reconocer impuestos diferidos en empresas con cultivos y animales", "4-2"],
      ["32,13 %", "es la tasa de UNACEM Ecuador en 2024 sobre el gasto total", "4-3"],
      ["2,72", "millones de dólares de pasivo diferido neto en 2024, frente a 3,49 en 2023", "4-3"]]
  },

  /* Apoyos complementarios: apartado -> { después del párrafo n.º (desde 1): componente } */
  apoyos: {
    "1-2": { 1: "metodos" },
    "1-3": { 4: "pilar2" },
    "2-1": { 4: "desgaste" },
    "2-2": { 4: "calculadora", 6: "beta" },
    "2-3": { 3: "vehiculo" },
    "3-3": { 2: "peru" },
    "4-2": { 1: "correlacion", 4: "favorita" },
    "4-3": { 3: "calculo", 4: "cascada" }
  },

  /* Imágenes creadas con inteligencia artificial: fondo de portada y cabeceras */
  imagenes: { portada: "imagenes/portada.jpg", "seccion-1": "imagenes/seccion-1a.jpg", "seccion-2": "imagenes/seccion-2a.jpg", "seccion-3": "imagenes/seccion-3a.jpg", "seccion-4": "imagenes/seccion-4a.jpg" },

  /* Opciones del botón Fondo */
  fondos: [
    ["Oficina al anochecer", "imagenes/portada.jpg"], ["Balanza y biblioteca", "imagenes/seccion-1a.jpg"], ["Contabilidad en el tiempo", "imagenes/seccion-1b.jpg"],
    ["Calculadora y monedas", "imagenes/seccion-2a.jpg"], ["Globo conectado", "imagenes/seccion-3a.jpg"], ["Lupa y gráficos", "imagenes/seccion-3b.jpg"],
    ["Volcán andino", "imagenes/seccion-4a.jpg"], ["Planta al atardecer", "imagenes/seccion-4b.jpg"], ["Sin imagen", ""]
  ],

  /* Una imagen dentro de cada sección: apartado -> archivo y párrafo tras el que aparece */
  ambiente: {
    "1-2": { tras: 2, src: "imagenes/seccion-1b.jpg", alt: "Un libro de cuentas antiguo con pluma, una máquina mecánica y una computadora portátil con gráficos sobre un escritorio", pie: "Imagen ilustrativa creada con inteligencia artificial." },
    "2-3": { tras: 2, src: "imagenes/seccion-2b.jpg", alt: "Un camión de reparto en miniatura junto a tres pilas de monedas cada vez más bajas", pie: "Imagen ilustrativa creada con inteligencia artificial." },
    "3-2": { tras: 1, src: "imagenes/seccion-3b.jpg", alt: "Una lupa sobre un informe con gráficos, delante de barras de distinta altura", pie: "Imagen ilustrativa creada con inteligencia artificial. No representa datos." },
    "4-3": { tras: 1, src: "imagenes/seccion-4b.jpg", alt: "Silos y torre de una planta de cemento al atardecer, con montañas al fondo", pie: "Imagen ilustrativa creada con inteligencia artificial. No es la planta de la empresa." }
  },

  /* Frases del propio texto que se resaltan */
  frases: [
    "cuánto ganó según sus cuentas y cuánto ganó según la ley de impuestos",
    "los impuestos diferidos aparecen solo en el 11,4 % de los casos",
    "explicar la NIC 12 con palabras sencillas, sin perder el rigor",
    "permiten seguir cada cifra desde la utilidad hasta el impuesto final",
    "el gasto que pide mostrar la norma suma la parte corriente y la parte diferida",
    "reconocer una deuda futura resulta casi obligatorio y reconocer un ahorro futuro exige buenas razones",
    "detrás de cada cuenta diferida hay una historia que empezó en un año y terminará en otro",
    "la otra compara lo que valen los bienes y las deudas en cada sistema",
    "operaciones que crean al mismo tiempo un bien y una deuda",
    "las empresas no registran impuestos diferidos por ese motivo",
    "la utilidad y el impuesto pueden moverse por separado sin que haya ningún error",
    "el valor que la ley de impuestos le da a un bien o a una deuda",
    "el impuesto que se pagó de más en un año se recupera en el otro",
    "tomar la que estará vigente cuando la diferencia se compense",
    "un activo que nunca se podrá usar solo sirve para adornar el balance",
    "un porcentaje alto no significa por fuerza que la empresa haya planificado mal ni uno bajo que haya hecho trampa",
    "la norma es la misma, pero lo que se consigue con ella depende del entorno",
    "deja un margen que algunas empresas aprovechan para presentar una imagen más favorable",
    "los pasivos sí anticipan los pagos futuros en ambos países",
    "la pérdida de valor de los bienes es lo que más se relaciona con el impuesto diferido",
    "admitir el límite es también una forma de cuidar la confianza del lector",
    "permite reconocer impuestos diferidos únicamente en los casos y condiciones que él mismo enumera",
    "las áreas contable y tributaria tienen que coordinarse",
    "separar los pagos extraordinarios de los habituales",
    "hacer una lista de los bienes y las deudas con sus dos valores, el de los libros y el de la ley",
    "una manera razonable de contarse compromisos y ahorros",
    "La dificultad verdadera está en decidir si habrá ganancias para usar un ahorro futuro y qué tarifa se aplicará",
    "unas notas claras y completas parecen la mejor defensa para el lector",
    "vuelve indispensable el trabajo conjunto entre contadores y tributaristas",
    "una sola cifra no basta para juzgar cuánto paga una empresa por sus ganancias"
  ]
};
