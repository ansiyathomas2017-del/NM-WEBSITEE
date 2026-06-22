import { Link } from "react-router-dom";
import { IoHeartOutline, IoTrashOutline } from "react-icons/io5";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useWishlist } from "../../context/useWishlist";
import { getSkinPricing } from "../../utils/skinPricing";
import "./wishlist.css";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <div className="wl-page">
      <Header />
      <main className="wl-container">
        {wishlistItems.length === 0 ? (
          <section className="wl-empty">
            <span className="wl-empty-icon"><IoHeartOutline /></span>
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart on a product you love and it will appear here.</p>
            <Link to="/skins">Explore Skins</Link>
          </section>
        ) : (
          <section className="wl-grid" aria-label="Wishlisted products">
            {wishlistItems.map((item) => {
              const { product, basePath, category } = item;
              const detailPath = `${basePath}/${product.id}?category=${encodeURIComponent(category || "Mobile")}`;
              const pricing = basePath === "/skins" ? getSkinPricing(product.id) : null;

              return (
                <article className="wl-card" key={`${basePath}-${product.id}`}>
                  <Link to={detailPath} className="wl-card-media">
                    <img src={product.img} alt={product.title} />
                  </Link>
                  <div className="wl-card-body">
                    <Link to={detailPath} className="wl-card-title">{product.title}</Link>
                    <div className="wl-card-price">
                      {pricing ? (
                        <>
                          <span className="wl-card-mrp">{pricing.mrp.toLocaleString()}</span>
                          <strong>{"\u20B9"}{pricing.price.toLocaleString()}</strong>
                        </>
                      ) : (
                        <strong>{product.price}</strong>
                      )}
                    </div>
                    <div className="wl-card-actions">
                      <Link to={detailPath}>View Product</Link>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id, basePath)}
                        aria-label={`Remove ${product.title} from wishlist`}
                      >
                        <IoTrashOutline /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
