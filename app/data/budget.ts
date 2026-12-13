// Presupuesto para 2 personas, nivel cómodo, salida desde México, 1-23 mayo 2027
// Hoteles nivel 3-3.5 estrellas. Temporada baja-media (inicios de mayo): evita el bank holiday del 31 may y el half-term inglés (29 may-6 jun).
// Tipos de cambio del 11 dic 2026 (BCE vía frankfurter.dev): 1 USD ≈ 19.91 MXN, 1 EUR ≈ 21.54 MXN, 1 GBP ≈ 25.80 MXN
// Todos los montos están en USD para fácil conversión. Las partidas que se pagan en GBP/EUR
// se recalcularon con el tipo de cambio del 11 dic 2026 (0.772 GBP, 0.924 EUR por USD).

export type BookingStatus = "pendiente" | "reservado" | "pagado";

export type BudgetItem = {
  label: string;
  amount: number; // USD
  detail?: string;
  status?: BookingStatus; // default: pendiente
};

export type CountryBudget = {
  countryId: string;
  items: BudgetItem[];
};

export const exchangeRates = {
  USD: 1,
  MXN: 19.91, // 11 dic 2026
  EUR: 0.924, // 1 USD = 0.924 EUR
  GBP: 0.772, // 1 USD = 0.772 GBP
};

export type Currency = keyof typeof exchangeRates;

export const currencies: Currency[] = ["MXN", "USD", "EUR", "GBP"];

export const currencySymbols: Record<Currency, string> = {
  USD: "$",
  MXN: "$",
  EUR: "€",
  GBP: "£",
};

export const currencyLabels: Record<Currency, string> = {
  USD: "USD",
  MXN: "MXN",
  EUR: "EUR",
  GBP: "GBP",
};

// All numbers in USD, for 2 people total, nivel cómodo con hoteles 3-3.5★
export const budgets: CountryBudget[] = [
  {
    countryId: "inglaterra",
    items: [
      {
        label: "Vuelo redondo CDMX → Londres (regreso desde Edimburgo)",
        amount: 2617.5,
        status: "pagado",
        detail: "COMPRADO. Ida: AM 7 CDMX → LHR, vie 30 abr 10:30 PM → sáb 1 may 4:00 PM. Regreso: AF 1887 EDI → CDG dom 23 may 5:40 AM → 8:45 AM, AM 6 CDG → CDMX 2:55 PM → 7:10 PM. Pagado: $52,114 MXN los 2 (≈ $2,618 USD al tipo de cambio del 11 dic 2026).",
      },
      {
        label: "Hospedaje Londres (7 noches, hoteles 3-3.5★ centro)",
        amount: 1030,
        detail: "hub by Premier Inn Marylebone $1,029 los 7 noches (Booking, 13 dic 2026, calificación 8+). Cuartos chicos (~11 m²) pero en zona 1. Más barato: hub Earl's Court–West Brompton $878. Más espacio: President Hotel $1,289.",
      },
      {
        label: "Transporte en Londres con contactless (2 personas)",
        amount: 180,
        detail: "Pago por viaje con tarjeta o celular contactless (uno por persona, siempre el mismo): cap diario zonas 1-2 £8.90 y cap semanal lun-dom £44.70 (tarifas 2026; las de 2027 salen en marzo). ~£70/persona con el trayecto desde Heathrow. Más barato que la 7-Day Travelcard zonas 1-6 (£81.60). Cubre tube, bus, Overground y DLR.",
      },
      {
        label: "Transporte día 8 (Windsor, Kew y Heathrow)",
        amount: 90,
        detail: "2 personas: Paddington → Windsor & Eton Central + Windsor & Eton Riverside → Richmond (~£30), Kew → centro (~£7) y Elizabeth line a Heathrow (~£31). Con Piccadilly line a Heathrow ahorran ~£19, pero tarda más.",
      },
      {
        label: "Tour día Wiltshire (Stonehenge + Bath + Castle Combe)",
        amount: 300,
        detail: "Precio cotizado en USD por agencias (no se recalcula). Tour organizado de día completo desde Londres con bus + guía + entradas a Stonehenge y Roman Baths. ~$130-180/persona según si incluye entradas (precios oct 2026). Operadores: Golden Tours, Premium Tours, Evan Evans. Recoge en hotel central o Victoria Coach. 10-12h. Alternativa self-drive con renta de auto 1 día ~$130 total.",
      },
      {
        label: "Coche rentado medio día (Seven Sisters)",
        amount: 120,
        detail: "Pick up en estación perimetral sur (East Croydon o similar — evitar central London por tarifas y tráfico). $60 renta + $20 gasolina + $7 parking Birling Gap + $20 seguro + $15 tube a/desde estación. Roundtrip ~80 millas. Manejar del lado izquierdo en UK — primera vez = estrés, ir despacio.",
      },
      {
        label: "Vuelo Londres (LHR) → Dublín (DUB), sáb 8 may",
        amount: 275,
        detail: "Google Flights (13 dic 2026): Aer Lingus LHR 8:10 PM → DUB 9:30 PM ~$102/persona (tarifa básica, sin maleta documentada: ~$35 c/u, confirmar al reservar). La de 5:55 PM ~$77 si prefieren llegar antes, pero obliga a salir de Kew a las 3 PM.",
      },
      {
        label: "Entradas atracciones pagadas",
        amount: 521,
        detail: "Precios oficiales dic 2026: Westminster Abbey £32×2=$83, Tower of London £38×2=$98, St Paul's Cathedral £27×2=$70, Shakespeare's Globe tour ~£27×2=$70, Painted Hall Greenwich £19×2=$49, Windsor Castle ~£33×2=$86, Kew Gardens £25×2=$65. Varios sitios aún no publican precios 2027. El Royal Observatory está cerrado por obras. Reservar online para evitar colas. GRATIS: British Museum, National Gallery, Tate Modern, Sir John Soane's Museum, Sky Garden (reservar), Columbia Road Flower Market (dom), Queen's House y National Maritime Museum (Greenwich), St James's Park, Hill Garden Pergola, Holly Village, Cambio de Guardia Buckingham.",
      },
      {
        label: "Comida y bebidas (7 días)",
        amount: 1515,
        detail: "7 días × ~$216/día para 2. Mix: desayuno casual/hotel ($30), lunch pub o mercado ($35), cena mid-range ($90-100), 2-3 pints/día ($25). Highlights: cena Sherlock Holmes Pub día 3, curry Brick Lane día 2 dom, dinner Borough Market area día 5, pub Hampstead día 6, lunch Alfriston día 7 Seven Sisters. Una cena especial opcional: The Ivy Market Grill ($120 los 2).",
      },
      {
        label: "Teatro West End (opcional)",
        amount: 105,
        detail: "Día 3 noche. Mamma Mia, Les Misérables, Phantom, Wicked. TKTS Leicester Square día del show £30-50/persona. Saltable si quieren ahorrar.",
      },
      {
        label: "Buffer (taxis nocturnos, propinas, imprevistos)",
        amount: 105,
        detail: "Uber/black cab cuando tube cierra ~midnight semana (1 AM weekends). Propinas restaurantes (12.5% típico, verificar si ya incluida en bill). Misc.",
      },
    ],
  },
  {
    countryId: "irlanda",
    items: [
      {
        label: "Hospedaje (9 noches, hoteles 3-3.5★)",
        amount: 1720,
        detail: "Booking (13 dic 2026): Premier Inn Dublin City Gloucester St 8-11 may $498, Menlo Park Hotel Galway (con parking, cancelación gratis) 11-13 $456, Station Lodge Sligo 13-14 $106, Causeway Hotel (junto a Giant's Causeway) 14-15 $323 (quedaban 2 cuartos), Moxy Belfast 15-16 $233, Premier Inn Dublin Airport 16-17 $104. En Galway hay más baratos: Woodquay House $320, Balcony House $324.",
      },
      {
        label: "Renta de coche automático (7 días, 10-17 may)",
        amount: 520,
        detail: "Kayak (13 dic 2026): automático desde $174 los 7 días en aeropuerto DUB (manual desde $94), sin seguro total. + cobertura total ~€25-30/día si no la cubre la tarjeta + cargo por cruzar a Irlanda del Norte (~£30). Recoger en el aeropuerto suele ser más barato y con más automáticos que en el centro.",
      },
      {
        label: "Gasolina + tolls + parking",
        amount: 275,
        detail: "~1,300 km de ruta. Diesel ~€1.70/L. Tolls M50/M1 + parking en ciudades.",
      },
      {
        label: "Comida y bebidas",
        amount: 1380,
        detail: "10 días × $138/día para 2 (desayuno casual + comida + cena con pints). Pubs son la experiencia, no escatimar.",
      },
      {
        label: "Actividades y entradas",
        amount: 500,
        detail: "Precios dic 2026: Book of Kells (€25×2), Cliffs of Moher online antes de las 11 AM (€9×2), Giant's Causeway (desde £15×2), Dunluce Castle (£6×2), Titanic Belfast (£24.95×2), Vintage Tea Trips (€59.50×2), Powerscourt Waterfall (€8×2), Newgrange + Knowth (€18×2), Black Cab Tour (~£30×2), Kylemore Abbey (€18×2, opcional). No incluye Malahide Castle (precio sin confirmar) ni Guinness Storehouse (opcional, desde €26).",
      },
      {
        label: "Vuelo Dublín → Edimburgo",
        amount: 165,
        detail: "Google Flights (13 dic 2026), lun 17 may: Aer Lingus 6:30 PM ~$46/persona (la de 5:50 PM ~$65); Ryanair 4:05 PM ~$45. + maleta documentada ~$35 c/u. Google sugiere que suele bajar entre febrero y mayo.",
      },
    ],
  },
  {
    countryId: "escocia",
    items: [
      {
        label: "Hospedaje (6 noches, hoteles 3-3.5★)",
        amount: 1370,
        detail: "Booking (13 dic 2026): Edimburgo 17-20 may Four Points Flex by Sheraton $650 (1 km del centro) o Tynecastle Park Hotel $593 (2.6 km, 9.1), Fort William Barra's Loft $194 (Alltonside $149), Portree Pink House Skye $271 (elegido; no reembolsable), Moxy Edinburgh Airport $256 con impuestos (a pie de la terminal).",
      },
      {
        label: "Coche rentado (3 días)",
        amount: 250,
        detail: "Automático con seguro completo. Kayak (13 dic 2026): automático desde $141 los 3 días en aeropuerto EDI, + seguro. Pickup día 20, return en aeropuerto EDI la tarde del día 22, con Hertz/Europcar/Enterprise. Días 18-19 sin coche: Duddingston se hace caminando por Holyrood Park.",
      },
      {
        label: "Gasolina + parking",
        amount: 120,
        detail: "~1,000 km de ruta. Diesel ~£1.65/L. Sin parking nocturno en Edimburgo (coche se recoge el día 20). Pink House (Portree) no tiene parking: los públicos cercanos son gratis de 6 PM a 8 AM.",
      },
      {
        label: "Transporte público (tram + buses)",
        amount: 85,
        detail: "Tram aeropuerto Edimburgo → centro x2 personas ida = $20 (£7.90 c/u). Buses/taxis dentro de Edimburgo días 18-19 (~$25). Buffer taxis/Uber ocasionales.",
      },
      {
        label: "Comida y bebidas",
        amount: 955,
        detail: "6 días × ~$159/día. Edimburgo es más caro que Irlanda. Incluye pub food (Sheep Heid Inn), restaurantes de gama media-alta (The Witchery), drinks en pubs históricos (Banshee, Frankenstein) y Lounge 33 en Leith y mariscos en Skye.",
      },
      {
        label: "Actividades y entradas",
        amount: 385,
        detail: "Precios dic 2026: Edinburgh Castle (£23.50×2), Islander workshop bolsa Harris Tweed (£70-125 c/u, ~£85×2), Museum of Magic (£7.50×2), Eilean Donan Castle (£13×2), Urquhart Castle/Loch Ness (£14×2), Old Man of Storr parking (£6), Glenfinnan parking (£5). Gratis: National Museum of Scotland, Portrait Gallery, Plodda Falls y Tron Kirk. Holyroodhouse se quitó: cierra del 18 al 26 de mayo de 2027.",
      },
    ],
  },
];

// Calculate total for a country in a specific currency
export function getCountryTotal(countryId: string): number {
  const budget = budgets.find((b) => b.countryId === countryId);
  if (!budget) return 0;
  return budget.items.reduce((sum, item) => sum + item.amount, 0);
}

// Total grand total in USD
export function getGrandTotal(): number {
  return budgets.reduce((sum, b) => sum + b.items.reduce((s, i) => s + i.amount, 0), 0);
}

// Format amount for display
export function formatAmount(amountUSD: number, currency: Currency): string {
  const converted = amountUSD * exchangeRates[currency];
  const symbol = currencySymbols[currency];
  const label = currencyLabels[currency];

  // For MXN (large numbers), no decimals; for others, no decimals as well for cleaner UI
  const formatted = converted.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return `${symbol}${formatted} ${label}`;
}
