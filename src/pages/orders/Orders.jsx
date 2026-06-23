import { useState } from "react";
import { Link } from "react-router-dom";
import {
  IoBagHandleOutline,
  IoCheckmarkCircle,
  IoClose,
  IoEyeOutline,
  IoPrintOutline,
  IoTimeOutline,
  IoCarOutline,
} from "react-icons/io5";
import AccountLayout from "../../components/account/AccountLayout";
import { useOrders } from "../../context/useOrders";
import {
  ORDER_STATUSES,
  canCancelOrder,
  canReturnOrder,
  normalizeOrderStatus,
} from "../../utils/orders";
import "./orders.css";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(value);

const formatOrderDate = (value) => {
  if (!value) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
};

const getItemMeta = (item) => ({
  category: (item.options?.brand || item.options?.type || "Product").toUpperCase(),
  size: item.options?.model || item.options?.coverage || "Standard",
  color: item.options?.finish || item.options?.packSize || "Default",
  quantity: item.quantity,
});

function StatusBadge({ status }) {
  const normalized = normalizeOrderStatus(status);

  if (normalized === ORDER_STATUSES.DELIVERED) {
    return (
      <span className="ord-status ord-status-delivered">
        <IoCheckmarkCircle aria-hidden="true" />
        DELIVERED
      </span>
    );
  }

  if (normalized === ORDER_STATUSES.SHIPPED) {
    return (
      <span className="ord-status ord-status-shipped">
        <IoCarOutline aria-hidden="true" />
        SHIPPED
      </span>
    );
  }

  if (normalized === ORDER_STATUSES.CANCELLED) {
    return <span className="ord-status ord-status-cancelled">CANCELLED</span>;
  }

  if (normalized === ORDER_STATUSES.RETURN_REQUESTED) {
    return <span className="ord-status ord-status-return">RETURN REQUESTED</span>;
  }

  return (
    <span className="ord-status ord-status-placed">
      <IoTimeOutline aria-hidden="true" />
      PLACED
    </span>
  );
}

function buildInvoiceHtml(order) {
  const itemsHtml = order.items.map((item) => {
    const meta = getItemMeta(item);
    return `
      <tr>
        <td>${item.product.title}</td>
        <td>${meta.size}</td>
        <td>${meta.color}</td>
        <td>${item.quantity}</td>
        <td>${formatPrice(item.price * item.quantity)}</td>
      </tr>
    `;
  }).join("");

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Invoice ${order.orderId}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 32px; color: #111; }
          h1 { margin: 0 0 8px; font-size: 24px; }
          table { width: 100%; border-collapse: collapse; margin-top: 24px; }
          th, td { border-bottom: 1px solid #ddd; padding: 10px 8px; text-align: left; font-size: 13px; }
          th { text-transform: uppercase; font-size: 11px; letter-spacing: 0.08em; }
          .total { margin-top: 18px; font-size: 18px; font-weight: 700; }
        </style>
      </head>
      <body>
        <h1>Invoice</h1>
        <p>Order ID: <strong>${order.orderId}</strong></p>
        <p>Date: ${formatOrderDate(order.placedAt)}</p>
        <p>Status: ${normalizeOrderStatus(order.status)}</p>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Color</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        <p class="total">Grand Total: ${formatPrice(order.total)}</p>
      </body>
    </html>
  `;
}

export default function Orders() {
  const { orders, cancelOrder, requestReturn } = useOrders();
  const [trackingOrder, setTrackingOrder] = useState(null);

  const handleCancel = (order) => {
    if (!canCancelOrder(order.status)) return;
    const confirmed = window.confirm(`Cancel order ${order.orderId}?`);
    if (confirmed) cancelOrder(order.orderId);
  };

  const handleReturn = (order) => {
    if (!canReturnOrder(order.status)) return;
    const confirmed = window.confirm(`Request a return for order ${order.orderId}?`);
    if (confirmed) requestReturn(order.orderId);
  };

  const handleInvoice = (order) => {
    const printWindow = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
    if (!printWindow) return;

    printWindow.document.write(buildInvoiceHtml(order));
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <AccountLayout activeNav="orders">
      <section className="ord-panel">
        <header className="ord-header">
          <IoTimeOutline aria-hidden="true" />
          <h1>ORDER HISTORY</h1>
        </header>
        <div className="ord-divider" />

        {orders.length === 0 ? (
          <div className="ord-empty">
            <span className="ord-empty-icon"><IoBagHandleOutline /></span>
            <h2>No orders yet</h2>
            <p>Your completed purchases will appear here.</p>
            <Link to="/skins">Start Shopping</Link>
          </div>
        ) : (
          <div className="ord-list" aria-label="Order history">
            {orders.map((order) => (
              <article className="ord-card" key={order.orderId}>
                <header className="ord-card-head">
                  <div className="ord-meta-block">
                    <span>ORDER ID</span>
                    <strong>{order.orderId}</strong>
                  </div>
                  <div className="ord-meta-block">
                    <span>DATE</span>
                    <strong>{formatOrderDate(order.placedAt)}</strong>
                  </div>
                  <div className="ord-meta-block ord-meta-total">
                    <span>TOTAL</span>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>
                </header>

                <div className="ord-card-body">
                  {order.items.map((item, index) => {
                    const meta = getItemMeta(item);

                    return (
                      <div className="ord-item-row" key={item.cartKey}>
                        {index === 0 ? (
                          <button
                            type="button"
                            className="ord-track-btn"
                            onClick={() => setTrackingOrder(order)}
                          >
                            <IoEyeOutline aria-hidden="true" />
                            TRACK ORDER
                          </button>
                        ) : (
                          <span className="ord-track-spacer" aria-hidden="true" />
                        )}

                        <div className="ord-item-media">
                          <img src={item.product.img} alt={item.product.title} />
                        </div>

                        <div className="ord-item-copy">
                          <span className="ord-item-category">{meta.category}</span>
                          <h2>{item.product.title.toUpperCase()}</h2>
                          <p>SIZE: {meta.size} | COLOR: {meta.color} | QTY: {meta.quantity}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <footer className="ord-card-foot">
                  <div className="ord-foot-actions">
                    {canReturnOrder(order.status) ? (
                      <button type="button" className="ord-outline-btn" onClick={() => handleReturn(order)}>
                        RETURN
                      </button>
                    ) : canCancelOrder(order.status) ? (
                      <button type="button" className="ord-outline-btn" onClick={() => handleCancel(order)}>
                        CANCEL
                      </button>
                    ) : (
                      <span className="ord-foot-spacer" />
                    )}

                    <button type="button" className="ord-invoice-btn" onClick={() => handleInvoice(order)}>
                      <IoPrintOutline aria-hidden="true" />
                      INVOICE
                    </button>
                  </div>

                  <div className="ord-foot-summary">
                    <strong>{formatPrice(order.total)}</strong>
                    <StatusBadge status={order.status} />
                  </div>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      {trackingOrder && (
        <div className="ord-modal-backdrop" onClick={() => setTrackingOrder(null)}>
          <div
            className="ord-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ord-track-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="ord-modal-head">
              <div>
                <h2 id="ord-track-title">Track Order</h2>
                <p>{trackingOrder.orderId}</p>
              </div>
              <button type="button" className="ord-modal-close" onClick={() => setTrackingOrder(null)} aria-label="Close">
                <IoClose />
              </button>
            </header>

            <div className="ord-track-steps">
              {(trackingOrder.trackingSteps || []).map((step) => (
                <div className={`ord-track-step ${step.complete ? "complete" : ""}`} key={step.label}>
                  <span className="ord-track-dot" />
                  <span>{step.label}</span>
                </div>
              ))}
            </div>

            {trackingOrder.shippingAddress && (
              <p className="ord-track-address">
                Delivering to {trackingOrder.shippingAddress.city}, {trackingOrder.shippingAddress.state}
              </p>
            )}

            <Link
              to={`/track?order=${encodeURIComponent(trackingOrder.orderId)}`}
              className="ord-track-link"
              onClick={() => setTrackingOrder(null)}
            >
              Open full tracking page
            </Link>
          </div>
        </div>
      )}
    </AccountLayout>
  );
}
