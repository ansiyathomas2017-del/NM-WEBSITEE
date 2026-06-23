import { Link, useSearchParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useOrders } from "../../context/useOrders";
import { normalizeOrderStatus } from "../../utils/orders";
import "./track.css";

export default function Track() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order");
  const { orders } = useOrders();
  const order = orders.find((item) => item.orderId === orderId) || null;

  return (
    <div className="trk-page">
      <Header />
      <main className="trk-container">
        {!orderId ? (
          <section className="trk-card">
            <h1>Track Order</h1>
            <p>Enter an order ID from your order history to view shipment updates.</p>
            <Link to="/orders">View Order History</Link>
          </section>
        ) : !order ? (
          <section className="trk-card">
            <h1>Order Not Found</h1>
            <p>We could not find tracking details for {orderId}.</p>
            <Link to="/orders">Back to Order History</Link>
          </section>
        ) : (
          <section className="trk-card">
            <h1>Tracking {order.orderId}</h1>
            <p>Status: <strong>{normalizeOrderStatus(order.status)}</strong></p>
            <div className="trk-steps">
              {(order.trackingSteps || []).map((step) => (
                <div className={`trk-step ${step.complete ? "complete" : ""}`} key={step.label}>
                  <span className="trk-dot" />
                  <span>{step.label}</span>
                </div>
              ))}
            </div>
            {order.shippingAddress && (
              <p className="trk-address">
                Delivering to {order.shippingAddress.city}, {order.shippingAddress.state}
              </p>
            )}
            <Link to="/orders">Back to Order History</Link>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
