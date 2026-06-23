import { useMemo, useState } from "react";
import OrderContext from "./orderContext";
import {
  ORDER_STATUSES,
  buildTrackingSteps,
  generateOrderId,
  loadOrdersForUser,
  normalizeStoredOrder,
  persistOrders,
} from "../utils/orders";

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(loadOrdersForUser);

  const saveOrders = (nextOrders) => {
    const normalized = nextOrders.map(normalizeStoredOrder);
    setOrders(normalized);
    persistOrders(normalized);
    return normalized;
  };

  const addOrder = (order) => {
    const nextOrder = normalizeStoredOrder({
      ...order,
      orderId: order.orderId || generateOrderId(),
      placedAt: order.placedAt || new Date().toISOString(),
      status: order.status || ORDER_STATUSES.PLACED,
      trackingSteps: buildTrackingSteps(order.status || ORDER_STATUSES.PLACED),
    });

    setOrders((prevOrders) => {
      const nextOrders = [nextOrder, ...prevOrders.filter((item) => item.orderId !== nextOrder.orderId)];
      persistOrders(nextOrders.map(normalizeStoredOrder));
      return nextOrders.map(normalizeStoredOrder);
    });

    sessionStorage.setItem("last_order", JSON.stringify(nextOrder));
    return nextOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prevOrders) => {
      const nextOrders = prevOrders.map((order) => (
        order.orderId === orderId
          ? normalizeStoredOrder({ ...order, status, trackingSteps: buildTrackingSteps(status) })
          : order
      ));
      persistOrders(nextOrders);
      return nextOrders;
    });
  };

  const cancelOrder = (orderId) => updateOrderStatus(orderId, ORDER_STATUSES.CANCELLED);

  const requestReturn = (orderId) => updateOrderStatus(orderId, ORDER_STATUSES.RETURN_REQUESTED);

  const value = useMemo(() => ({
    orders,
    addOrder,
    updateOrderStatus,
    cancelOrder,
    requestReturn,
  }), [orders]);

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}
