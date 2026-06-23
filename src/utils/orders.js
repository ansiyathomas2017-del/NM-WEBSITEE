import { getSeedOrders } from "./seedOrders";

const LEGACY_STORAGE_KEY = "gadget_wrap_orders";
const STORAGE_PREFIX = "gadget_wrap_orders";

export const ORDER_STATUSES = {
  PLACED: "Placed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  RETURN_REQUESTED: "Return Requested",
};

export function generateOrderId() {
  return `DO-${Math.floor(10000 + Math.random() * 90000)}`;
}

export function getStorageKey() {
  try {
    const user = JSON.parse(localStorage.getItem("gadget_wrap_user"));
    return user?.identifier ? `${STORAGE_PREFIX}_${user.identifier}` : `${STORAGE_PREFIX}_guest`;
  } catch {
    return `${STORAGE_PREFIX}_guest`;
  }
}

export function normalizeOrderStatus(status) {
  const value = (status || ORDER_STATUSES.PLACED).toLowerCase();

  if (value === "processing") return ORDER_STATUSES.PLACED;
  if (value === "shipped") return ORDER_STATUSES.SHIPPED;
  if (value === "delivered") return ORDER_STATUSES.DELIVERED;
  if (value === "cancelled" || value === "canceled") return ORDER_STATUSES.CANCELLED;
  if (value === "return requested") return ORDER_STATUSES.RETURN_REQUESTED;

  return status || ORDER_STATUSES.PLACED;
}

export function loadOrdersForUser() {
  const storageKey = getStorageKey();

  try {
    let orders = JSON.parse(localStorage.getItem(storageKey));
    orders = Array.isArray(orders) ? orders : [];

    if (orders.length === 0) {
      const legacyOrders = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY));
      if (Array.isArray(legacyOrders) && legacyOrders.length > 0) {
        orders = legacyOrders;
        localStorage.setItem(storageKey, JSON.stringify(legacyOrders));
      }
    }

    const latestSessionOrder = JSON.parse(sessionStorage.getItem("last_order"));
    if (latestSessionOrder?.orderId && !orders.some((order) => order.orderId === latestSessionOrder.orderId)) {
      orders = [normalizeStoredOrder(latestSessionOrder), ...orders];
      localStorage.setItem(storageKey, JSON.stringify(orders));
    }

    if (orders.length === 0) {
      orders = getSeedOrders().map(normalizeStoredOrder);
      localStorage.setItem(storageKey, JSON.stringify(orders));
    }

    return orders.map(normalizeStoredOrder);
  } catch {
    return [];
  }
}

export function persistOrders(orders) {
  localStorage.setItem(getStorageKey(), JSON.stringify(orders));
}

export function normalizeStoredOrder(order) {
  const status = normalizeOrderStatus(order.status);

  return {
    ...order,
    placedAt: order.placedAt || new Date().toISOString(),
    status,
    trackingSteps: order.trackingSteps || buildTrackingSteps(status),
    orderId: order.orderId?.startsWith("DO-")
      ? order.orderId
      : order.orderId?.replace(/^GW/, "DO-") || generateOrderId(),
  };
}

export function buildTrackingSteps(status) {
  const normalized = normalizeOrderStatus(status);

  if (normalized === ORDER_STATUSES.CANCELLED) {
    return [
      { label: "Order placed", complete: true },
      { label: "Order cancelled", complete: true },
    ];
  }

  if (normalized === ORDER_STATUSES.RETURN_REQUESTED) {
    return [
      { label: "Order placed", complete: true },
      { label: "Shipped", complete: true },
      { label: "Delivered", complete: true },
      { label: "Return requested", complete: true },
    ];
  }

  return [
    { label: "Order placed", complete: true },
    { label: "Shipped", complete: [ORDER_STATUSES.SHIPPED, ORDER_STATUSES.DELIVERED].includes(normalized) },
    { label: "Out for delivery", complete: normalized === ORDER_STATUSES.DELIVERED },
    { label: "Delivered", complete: normalized === ORDER_STATUSES.DELIVERED },
  ];
}

export function canCancelOrder(status) {
  const normalized = normalizeOrderStatus(status);
  return [ORDER_STATUSES.PLACED, ORDER_STATUSES.SHIPPED].includes(normalized);
}

export function canReturnOrder(status) {
  return normalizeOrderStatus(status) === ORDER_STATUSES.DELIVERED;
}
