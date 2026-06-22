const ORDERS_STORAGE_KEY = "gadget_wrap_orders";

export function getOrders() {
  try {
    const savedOrders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY));
    const orders = Array.isArray(savedOrders) ? savedOrders : [];
    const latestSessionOrder = JSON.parse(sessionStorage.getItem("last_order"));

    if (latestSessionOrder?.orderId && !orders.some((order) => order.orderId === latestSessionOrder.orderId)) {
      const migratedOrder = {
        placedAt: null,
        status: "Processing",
        ...latestSessionOrder
      };
      const migratedOrders = [migratedOrder, ...orders];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(migratedOrders));
      return migratedOrders;
    }

    return orders;
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const existingOrders = getOrders().filter((savedOrder) => savedOrder.orderId !== order.orderId);
  const nextOrders = [order, ...existingOrders];
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
  return nextOrders;
}
