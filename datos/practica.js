/* Resúmenes, preguntas, juego, tarjetas y mapa. Todo sale del documento; «ap» es el apartado de origen.
   En cada pregunta la PRIMERA opción es la correcta: el sitio las mezcla al mostrarlas. */
window.PRACTICA = {
  esencial: {
    "seccion-1": [
      ["El gasto por impuesto tiene dos partes: la corriente, que se paga por este año, y la diferida, que queda pendiente.", "1-1"],
      ["Las diferencias temporarias se compensan en otros años; las permanentes no dejan efecto futuro.", "1-1"],
      ["La norma actual usa el método del balance: compara el valor en libros con el que da la ley.", "1-2"]],
    "seccion-2": [
      ["Se parte de la utilidad de los libros y se ajusta hasta llegar a la ganancia que reconoce la ley.", "2-1"],
      ["Valor en libros menos base fiscal da la diferencia temporaria; por la tarifa, da el impuesto diferido.", "2-2"],
      ["Un ahorro futuro solo se reconoce si es probable que haya ganancias para usarlo.", "2-4"]],
    "seccion-3": [
      ["La norma es la misma, pero lo que se consigue con ella depende del entorno de cada país.", "3-1"],
      ["Como se apoya en cálculos sobre el futuro, deja un margen que algunas empresas aprovechan.", "3-2"],
      ["La formación es la respuesta que más autores comparten frente a las dificultades.", "3-4"]],
    "seccion-4": [
      ["El reglamento ecuatoriano solo permite impuestos diferidos en los casos que enumera: 14 en 2023.", "4-1"],
      ["En UNACEM Ecuador, la tasa de 2024 va del 26,88 % al 32,13 % según qué gasto se incluya.", "4-3"],
      ["Para empezar en cualquier empresa: listar bienes y deudas con su valor en libros y el de la ley.", "4-4"]]
  },

  preguntas: {
    "seccion-1": [
      { q: "¿Qué suma el gasto por impuesto que pide mostrar la norma?", o: ["La parte corriente y la parte diferida", "La utilidad y el patrimonio", "Las multas y los ingresos exentos"], r: "Suma lo que se paga por las ganancias del año y los efectos que quedan pendientes.", ap: "1-1" },
      { q: "Una multa que la ley nunca acepta como gasto, ¿qué produce?", o: ["Una diferencia permanente", "Una diferencia temporaria", "Un activo por impuesto diferido"], r: "El tema termina ese mismo año, así que no da lugar a impuesto diferido.", ap: "1-1" },
      { q: "¿Con qué método se queda la norma actual?", o: ["Con el método del balance", "Con la comparación de utilidades", "Con el que elija cada empresa"], r: "Compara lo que valen los bienes y las deudas en los libros y para la ley.", ap: "1-2" },
      { q: "¿De qué se ocupa el cambio que rige desde el 1 de enero de 2023?", o: ["De operaciones que crean a la vez un bien y una deuda", "Del impuesto mínimo mundial", "De las multas y sanciones"], r: "Es el caso de los contratos de alquiler largos. La excepción por el impuesto mínimo llegó después, en mayo de 2023.", ap: "1-3" }],
    "seccion-2": [
      { q: "En la conciliación tributaria, ¿qué se hace con los gastos que el fisco no acepta?", o: ["Se suman a la utilidad", "Se restan de la utilidad", "Se dejan para el año siguiente"], r: "Se suman esos gastos y luego se restan los ingresos exentos y los beneficios permitidos.", ap: "2-1" },
      { q: "Si un bien vale más en los libros que para la ley, ¿qué aparece?", o: ["Un pasivo diferido", "Un activo diferido", "Nada, porque coinciden"], r: "La empresa ya aprovechó una ventaja que devolverá pagando más adelante.", ap: "2-2" },
      { q: "Beta S.A. tiene una diferencia de 260.000 dólares y la tarifa es del 25 %. ¿Cuál es el ahorro futuro?", o: ["65.000 dólares", "26.000 dólares", "272.000 dólares"], r: "260.000 × 25 % = 65.000 dólares.", ap: "2-2" },
      { q: "En el ejemplo del vehículo, ¿en qué año llega a su punto más alto el activo diferido?", o: ["En el año 3", "En el año 1", "En el año 5"], r: "Llega a 3.000 dólares en el tercer año y baja hasta cero en el quinto.", ap: "2-3" }],
    "seccion-3": [
      { q: "En Alemania, ¿qué halló Zimmermann (2024) sobre los activos diferidos y el valor de mercado?", o: ["Que no hay una relación clara", "Que lo duplican", "Que siempre lo reducen"], r: "Lo que sí pesaba era la utilidad y el gasto en investigación.", ap: "3-1" },
      { q: "Según Mura (2023), ¿para qué servía el margen de la norma en empresas italianas que no cotizan?", o: ["Para suavizar las ganancias y no mostrar pérdidas", "Para pagar más impuestos", "Para vender acciones"], r: "También servía para mantener a raya el nivel de deuda.", ap: "3-2" },
      { q: "En 50 empresas peruanas, ¿qué se relaciona más con el impuesto diferido?", o: ["La pérdida de valor de los bienes", "El desgaste normal", "El número de empleados"], r: "Queda muy por encima del desgaste normal, que actúa por un camino indirecto.", ap: "3-3" },
      { q: "¿Qué respuesta comparten más autores frente a las dificultades de la norma?", o: ["La formación", "Los programas informáticos", "Los manuales"], r: "Aparece por encima de los programas y de los manuales.", ap: "3-4" }],
    "seccion-4": [
      { q: "¿Cuántos casos de impuesto diferido admitía el reglamento ecuatoriano en 2023?", o: ["14", "9", "12"], r: "Pasó de 9 casos en 2015 a 14 en 2023.", ap: "4-1" },
      { q: "¿Qué particularidad tiene el Ecuador frente a la norma internacional?", o: ["Solo reconoce los casos que enumera su reglamento", "No aplica la NIC 12", "Reconoce todas las diferencias temporarias"], r: "Una diferencia puede existir en los libros y no tener efecto ante el fisco.", ap: "4-1" },
      { q: "¿Cuál fue la tasa de UNACEM Ecuador en 2024 sobre todo el gasto por impuesto?", o: ["32,13 %", "26,88 %", "25 %"], r: "6.734 ÷ 20.957 × 100 = 32,13 %. El 26,88 % es la tasa que informa la empresa.", ap: "4-3" },
      { q: "¿A qué se debe sobre todo la distancia entre esas dos tasas de 2024?", o: ["A la contribución temporal para la seguridad", "Al impuesto de años anteriores", "A un error de cálculo"], r: "Por sí sola añadió unos ocho puntos a la carga de 2024.", ap: "4-3" }]
  },

  /* Juego: respuesta correcta entre las tres opciones fijas */
  juego: { opciones: ["Activo diferido", "Pasivo diferido", "Ninguno"], casos: [
    { q: "Un bien vale menos en los libros que para la ley.", c: 0, r: "Hoy se pagó de más: se pagará menos después.", ap: "2-2" },
    { q: "En UNACEM Ecuador, la planta y el equipo valen más en los libros que para el fisco.", c: 1, r: "En un bien, más valor en libros significa que se pagará más después.", ap: "4-3" },
    { q: "Una multa que la ley nunca acepta como gasto.", c: 2, r: "Es una diferencia permanente: no deja efecto futuro.", ap: "1-1" },
    { q: "Una provisión para jubilación patronal, que la ley acepta solo cuando se paga.", c: 0, r: "En una deuda la lectura se da vuelta: deja un ahorro pendiente.", ap: "2-2" },
    { q: "Una deuda vale menos en los libros que para la ley.", c: 1, r: "Es una diferencia imponible: se pagará más después.", ap: "2-2" },
    { q: "Beta S.A. calcula que perderá 272.000 dólares de sus clientes y la ley solo le deja restar 12.000.", c: 0, r: "La diferencia de 260.000 dólares deja un ahorro futuro de 65.000.", ap: "2-2" },
    { q: "El valor de un bien es igual en los libros y para la ley.", c: 2, r: "Cuando los dos valores coinciden no hay nada más que hacer.", ap: "2-2" },
    { q: "Un vehículo se gasta en los libros en tres años y la ley admite un 20 % anual. Se mira el año 3.", c: 0, r: "Se registró más gasto del que la ley permite: se guarda un ahorro de 3.000 dólares.", ap: "2-3" }] },

  tarjetas: [
    ["Impuesto corriente", "Lo que se debe pagar por las ganancias de este año.", "1-1"],
    ["Impuesto diferido", "El efecto que queda pendiente para otros años.", "1-1"],
    ["Base fiscal", "El valor que la ley de impuestos da a un bien o a una deuda.", "2-2"],
    ["Diferencia temporaria", "La separación entre libros y ley que se cierra con el tiempo.", "1-1"],
    ["Diferencia permanente", "La separación que nunca se cierra.", "1-1"],
    ["Tasa efectiva", "La parte de la utilidad que se va en impuestos.", "2-4"],
    ["Conciliación tributaria", "El recorrido desde la utilidad de los libros hasta la ganancia que reconoce la ley.", "2-1"],
    ["Activo diferido", "Un ahorro pendiente: se pagará menos en el futuro.", "2-2"],
    ["Pasivo diferido", "Una obligación pendiente: se pagará más en el futuro.", "2-2"],
    ["Método del balance", "Comparar lo que valen los bienes y las deudas en los libros y para la ley.", "1-2"],
    ["Impuesto mínimo mundial", "Acuerdo para que los grandes grupos paguen al menos un 15 % en cada país donde operan.", "1-3"],
    ["Contribución temporal", "Pago de una sola vez o por pocos años que conviene separar de los impuestos habituales.", "4-3"]
  ],

  mapa: [
    { n: 0, t: "NIC 12", d: "Une lo que dicen los libros con lo que dice la ley: muestra el impuesto que se paga hoy junto con el que llegará o se ahorrará mañana.", ap: "1-1" },
    { n: 1, t: "Impuesto corriente", d: "Es la parte más fácil de reconocer: lo que se debe pagar al fisco por las ganancias del propio año.", ap: "2-1" },
    { n: 1, t: "Diferencias entre libros y ley", d: "La contabilidad y la ley pueden registrar un mismo hecho en momentos distintos. Hay que revisar si la diferencia se compensa con el tiempo.", ap: "1-1" },
    { n: 2, t: "Permanentes", d: "Se quedan donde nacieron y no dejan efecto futuro. Ejemplo: una multa que la ley no acepta como gasto.", ap: "1-1" },
    { n: 2, t: "Temporarias", d: "Tienen vuelta: se compensan en años posteriores. Son la raíz de los activos y pasivos diferidos.", ap: "2-2" },
    { n: 3, t: "Activo diferido", d: "Se pagará menos en el futuro. Solo se reconoce si es probable que la empresa gane lo suficiente para usarlo.", ap: "2-2" },
    { n: 3, t: "Pasivo diferido", d: "Se pagará más en el futuro. Reconocerlo resulta casi obligatorio.", ap: "2-2" }
  ],

  /* Tabla 10, año 2024, en miles de dólares */
  tasa: { utilidad: 20957, partes: [["Impuesto corriente", 5628, true], ["Impuesto de años anteriores", 6, true], ["Contribución temporal para la seguridad", 1680, false], ["Retenciones recibidas del exterior", 194, false], ["Impuesto diferido", -774, false]] }
};
