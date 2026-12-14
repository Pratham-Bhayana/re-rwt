/** Tax lives here so GST can be added later without touching invoice screens. */
export function computeTax(_subtotal: number, _discount: number) {
  return 0;
}

export function lineTotal(qty: number, rate: number) {
  return Math.max(0, qty) * Math.max(0, rate);
}

export function documentTotals(items: { qty: number; rate: number }[], discount = 0) {
  const subtotal = items.reduce((sum, item) => sum + lineTotal(item.qty || 0, item.rate || 0), 0);
  const safeDiscount = Math.min(Math.max(0, discount), subtotal);
  const tax = computeTax(subtotal, safeDiscount);
  return { subtotal, discount: safeDiscount, tax, total: subtotal - safeDiscount + tax };
}

export function paidAmount(payments: { amount: number }[] = []) {
  return payments.reduce((sum, p) => sum + (p.amount || 0), 0);
}
