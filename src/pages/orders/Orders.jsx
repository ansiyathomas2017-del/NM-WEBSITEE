import { Link } from "react-router-dom";
import { IoBagHandleOutline, IoChevronForward, IoLocationOutline, IoReceiptOutline, IoCalendarOutline } from "react-icons/io5";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getOrders } from "../../utils/orders";
import "./orders.css";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(value);

const formatOrderDate = (value) => {
  if (!value) return "Recently placed";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
};

export default function Orders() {
  const orders = getOrders();

  return (
    <div className="ord-page">
      <Header />
      <main className="ord-container">
        <div className="ord-title-row">
          <div>
            <span>Account</span>
            <h1>My Orders</h1>
            <p>Review your previous purchases and order details.</p>
          </div>
          {orders.length > 0 && <span className="ord-count">{orders.length} {orders.length === 1 ? "order" : "orders"}</span>}
        </div>

        {orders.length === 0 ? (
          <section className="ord-empty">
            <span className="ord-empty-icon"><IoBagHandleOutline /></span>
            <h2>No orders yet</h2>
            <p>Your completed purchases will appear here.</p>
            <Link to="/skins">Start Shopping</Link>
          </section>
        ) : (
          <section className="ord-list" aria-label="Previous orders">
            {orders.map((order) => (
              <article className="ord-card" key={order.orderId}>
                <header className="ord-card-header">
                  <div className="ord-order-identity">
                    <span className="ord-order-icon"><IoReceiptOutline /></span>
                    <div>
                      <span>Order number</span>
                      <strong>#{order.orderId}</strong>
                    </div>
                  </div>
                  <div className="ord-order-summary">
                    <div className="ord-order-date">
                      <IoCalendarOutline />
                      <span>Placed {formatOrderDate(order.placedAt)}</span>
                    </div>
                    <div className="ord-order-total">
                      <span>Order total</span>
                      <strong>{formatPrice(order.total)}</strong>
                    </div>
                    <span className="ord-status"><i />{order.status || "Processing"}</span>
                  </div>
                </header>

                <div className="ord-products">
                  {order.items.map((item) => (
                    <div className="ord-product" key={item.cartKey}>
                      <div className="ord-product-media">
                        <img src={item.product.img} alt={item.product.title} />
                      </div>
                      <div className="ord-product-copy">
                        <h2>{item.product.title}</h2>
                        <p>{item.options?.brand} {item.options?.model}</p>
                        <span className="ord-quantity">Qty {item.quantity}</span>
                      </div>
                      <div className="ord-product-price">
                        <span>Item total</span>
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </div>
                    </div>
                  ))}
                </div>

                <footer className="ord-card-footer">
                  {order.shippingAddress && (
                    <span className="ord-delivery">
                      <IoLocationOutline /> Delivering to {order.shippingAddress.city}, {order.shippingAddress.state}
                    </span>
                  )}
                  <Link to={`/track?order=${encodeURIComponent(order.orderId)}`}>
                    Track shipment <IoChevronForward />
                  </Link>
                </footer>
              </article>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
