console.log("Rueda Libre JS v0.1 cargado");

// 9 tarifas de alquiler (COP) — alineadas con la tabla del cliente
const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDia = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDia = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDia = 110000;

const tarifas = [
  { tipo: "Urbana", plan: "1 hora", precio: tarifaUrbanaHora },
  { tipo: "Urbana", plan: "Medio día (4 h)", precio: tarifaUrbanaMedioDia },
  { tipo: "Urbana", plan: "Día completo", precio: tarifaUrbanaDia },
  { tipo: "Montaña", plan: "1 hora", precio: tarifaMontanaHora },
  { tipo: "Montaña", plan: "Medio día (4 h)", precio: tarifaMontanaMedioDia },
  { tipo: "Montaña", plan: "Día completo", precio: tarifaMontanaDia },
  { tipo: "Eléctrica", plan: "1 hora", precio: tarifaElectricaHora },
  { tipo: "Eléctrica", plan: "Medio día (4 h)", precio: tarifaElectricaMedioDia },
  { tipo: "Eléctrica", plan: "Día completo", precio: tarifaElectricaDia },
];

console.table(tarifas);

// Cotización de ejemplo: 2 bicicletas eléctricas por medio día = $140.000
const cantidad = 2;
const total = cantidad * tarifaElectricaMedioDia;
const totalFormateado = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
}).format(total);

console.log(
  `Cotización ejemplo: ${cantidad} bicicletas eléctricas por medio día = ${totalFormateado}`
);

function normalizar(texto) {
  return (texto ?? "")
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenerPrecioUnitario(tipo, plan) {
  switch (tipo) {
    case "urbana":
      switch (plan) {
        case "hora":
        case "1 hora":
          return tarifaUrbanaHora;
        case "medio":
        case "medio dia":
        case "medio dia (4 h)":
          return tarifaUrbanaMedioDia;
        case "dia":
        case "dia completo":
          return tarifaUrbanaDia;
        default:
          return null;
      }
    case "montana":
      switch (plan) {
        case "hora":
        case "1 hora":
          return tarifaMontanaHora;
        case "medio":
        case "medio dia":
        case "medio dia (4 h)":
          return tarifaMontanaMedioDia;
        case "dia":
        case "dia completo":
          return tarifaMontanaDia;
        default:
          return null;
      }
    case "electrica":
      switch (plan) {
        case "hora":
        case "1 hora":
          return tarifaElectricaHora;
        case "medio":
        case "medio dia":
        case "medio dia (4 h)":
          return tarifaElectricaMedioDia;
        case "dia":
        case "dia completo":
          return tarifaElectricaDia;
        default:
          return null;
      }
    default:
      return null;
  }
}

function iniciarCotizadorV02() {
  let tipoRaw = "";
  const diasValidos = [
    "lunes",
    "martes",
    "miercoles",
    "jueves",
    "viernes",
    "sabado",
    "domingo",
  ];

  do {
    tipoRaw = prompt(
      'Tipo de bicicleta (urbana, montana, electrica) o escribe "salir":'
    );
    if (tipoRaw === null) break;

    const tipo = normalizar(tipoRaw);
    if (tipo === "salir") break;

    const planRaw = prompt("Plan (hora, medio dia, dia completo):");
    if (planRaw === null) break;

    const cantidadRaw = prompt("Cantidad de bicicletas:");
    if (cantidadRaw === null) break;

    const diaRaw = prompt("Día de la semana (lunes a domingo):");
    if (diaRaw === null) break;

    const cumpleRaw = prompt("¿Hoy cumples años? (s/n):");
    if (cumpleRaw === null) break;

    const plan = normalizar(planRaw);
    const dia = normalizar(diaRaw);
    const cumpleAnios = normalizar(cumpleRaw) === "s";
    const cantidad = Number(String(cantidadRaw).trim());
    const precioUnitario = obtenerPrecioUnitario(tipo, plan);
    const diaValido = diasValidos.includes(dia);

    if (
      precioUnitario === null ||
      !diaValido ||
      Number.isNaN(cantidad) ||
      !Number.isInteger(cantidad) ||
      cantidad < 1
    ) {
      const msg =
        "Datos inválidos. Verifica tipo, plan, día o cantidad (entero mayor o igual a 1).";
      alert(msg);
      console.warn(msg, { tipoRaw, planRaw, cantidadRaw, diaRaw });
      continue;
    }

    const subtotal = precioUnitario * cantidad;
    let total = subtotal;
    let etiquetaPromo = "Sin promoción";

    const esLunesAJueves = diasValidos.slice(0, 4).includes(dia);

    if (tipo === "urbana" && dia === "martes") {
      const unidadesCobrar = Math.ceil(cantidad / 2);
      total = precioUnitario * unidadesCobrar;
      etiquetaPromo = `2x1 martes urbanas (pagas ${unidadesCobrar} de ${cantidad})`;
    } else if (tipo === "electrica" && esLunesAJueves) {
      total = Math.round(subtotal * 0.8);
      etiquetaPromo = "20% descuento eléctricas (lun-jue)";
    }

    const descuento = subtotal - total;
    const beneficioCumple = cumpleAnios
      ? "Recorrido guiado gratis: Sí"
      : "Recorrido guiado gratis: No";

    const resumen =
      `Subtotal: $${subtotal.toLocaleString("es-CO")}\n` +
      `Descuento (${etiquetaPromo}): -$${descuento.toLocaleString("es-CO")}\n` +
      `Total: $${total.toLocaleString("es-CO")}\n` +
      `${beneficioCumple}`;

    alert(resumen);
    console.log(resumen);
  } while (true);
}

if (window.location.pathname.includes("tarifas")) {
  iniciarCotizadorV02();
}