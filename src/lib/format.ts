// Utilidades de formato.

export function formatCurrency(amount?: number, currency = "USD"): string | null {
  if (amount == null) return null;
  try {
    return new Intl.NumberFormat("es-GT", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("es-GT")}`;
  }
}

/**
 * «US$838,400» / «US$5,662.50». Por defecto muestra centavos solo cuando los hay;
 * `cents` los fuerza (tarifas y rentas, para que la columna quede pareja: US$6.00, US$5,037.00).
 */
export function formatUsd(amount: number, cents = !Number.isInteger(amount)): string {
  return `US$${amount.toLocaleString("en-US", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function formatArea(m2?: number): string | null {
  if (m2 == null) return null;
  return `${m2.toLocaleString("es-GT", { maximumFractionDigits: 2 })} m²`;
}

/** Precio a mostrar respetando `priceConfirmed`. Nunca inventa precios. */
export function displayPrice(unit: {
  price?: number;
  currency?: string;
  priceConfirmed?: boolean;
}): string | null {
  if (unit.price == null) return null;
  if (unit.priceConfirmed === false) return null;
  return formatCurrency(unit.price, unit.currency ?? "USD");
}
