// Browser-local order store shared with the preview admin panel
// (localStorage key "pashafood_admin_v1", same browser only).
// On real hosting the server DB is the source of truth; this mirror lets the
// static preview admin show checkout orders with full detail.
export const ADMIN_KEY = "pashafood_admin_v1";
export type LocalOrderItem = { name: string; variantLabel: string; qty: number; price: number };
export type LocalOrder = {
  id: string; customer: string; customerName: string; phone: string;
  address: string; city: string; note: string;
  items: string; itemsList: LocalOrderItem[];
  subtotal: number; discount: number; promoCode: string;
  delivery: number; total: number; payment: string;
  status: string; date: string; source: string;
};
// Compare by last 10 digits so 0317-4262273, +92 317 4262273 and
// 3174262273 (no leading 0) all match the same order.
export const normalizePhone = (p: string) => {
  let d = String(p || "").replace(/[^0-9]/g, "");
  if (d.startsWith("0092")) d = d.slice(4);
  else if (d.startsWith("92") && d.length === 12) d = d.slice(2);
  return d.slice(-10);
};
export const ORDERS_BACKUP_KEY = "pashafood_orders_v1";
export const LAST_ORDER_KEY = "pf_last_order";
export const newOrderId = () =>
  "PF-" + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);

function loadDb(): any {
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    const db = raw ? JSON.parse(raw) : {};
    if (!Array.isArray(db.orders)) db.orders = [];
    if (!Array.isArray(db.people)) db.people = [];
    return db;
  } catch { return { orders: [], people: [] }; }
}

// Save a checkout order into the preview admin + auto-add the customer to
// People. Returns the saved order (with its id). Safe to call once per order.
export function saveLocalOrder(o: {
  id?: string; name: string; phone: string; address: string; city: string; note?: string;
  items: LocalOrderItem[]; subtotal: number; discount: number; promoCode?: string;
  delivery: number; total: number;
}): LocalOrder {
  const order: LocalOrder = {
    id: o.id || newOrderId(),
    customer: o.name, customerName: o.name, phone: o.phone,
    address: o.address, city: o.city, note: o.note || "",
    items: o.items.map(i => `${i.name} (${i.variantLabel}) x ${i.qty}`).join(", "),
    itemsList: o.items,
    subtotal: o.subtotal, discount: o.discount, promoCode: o.promoCode || "",
    delivery: o.delivery, total: o.total,
    payment: "Cash on Delivery (COD)",
    status: "Pending", date: new Date().toISOString(), source: "Website checkout",
  };
  try {
    const db = loadDb();
    if (!db.orders.some((x: any) => String(x.id) === order.id)) db.orders.unshift(order);
    const key = normalizePhone(o.phone);
    const person = db.people.find((p: any) => normalizePhone(p.phone) === key && key);
    if (person) { person.name = o.name; person.city = o.city; person.address = o.address; }
    else db.people.unshift({ id: Date.now(), name: o.name, phone: o.phone, city: o.city, address: o.address, blocked: false });
    localStorage.setItem(ADMIN_KEY, JSON.stringify(db));
    // Backup copy for tracking even if the admin store is reset/reseeded.
    try {
      const bak = JSON.parse(localStorage.getItem(ORDERS_BACKUP_KEY) || "[]");
      const list = Array.isArray(bak) ? bak : [];
      if (!list.some((x: any) => String(x.id) === order.id)) list.unshift(order);
      localStorage.setItem(ORDERS_BACKUP_KEY, JSON.stringify(list.slice(0, 50)));
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify({ id: order.id, phone: o.phone }));
    } catch { /* ignore */ }
  } catch { /* storage full/blocked: WhatsApp/server order still proceeds */ }
  return order;
}

export function findLocalOrder(id: string, phone: string): LocalOrder | null {
  try {
    const db = loadDb();
    let wantId = String(id || "").trim().toUpperCase().replace(/\s+/g, "");
    if (wantId && !wantId.startsWith("PF-")) wantId = "PF-" + wantId.replace(/^PF/, "");
    const wantPhone = normalizePhone(phone);
    const match = (o: any) =>
      String(o.id).toUpperCase().replace(/\s+/g, "") === wantId &&
      normalizePhone(o.phone) === wantPhone && wantPhone.length === 10;
    // Admin store first (status may have been updated there), then backup.
    const inAdmin = db.orders.find(match);
    if (inAdmin) return inAdmin;
    try {
      const bak = JSON.parse(localStorage.getItem(ORDERS_BACKUP_KEY) || "[]");
      if (Array.isArray(bak)) return bak.find(match) || null;
    } catch { /* ignore */ }
    return null;
  } catch { return null; }
}

// Last order placed on this device (for Track Order prefill).
export function lastLocalOrder(): { id: string; phone: string } | null {
  try {
    const v = JSON.parse(localStorage.getItem(LAST_ORDER_KEY) || "null");
    return v && v.id ? v : null;
  } catch { return null; }
}
