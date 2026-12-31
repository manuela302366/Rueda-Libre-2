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