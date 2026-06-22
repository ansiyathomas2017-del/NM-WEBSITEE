import { Link } from "react-router-dom";
import { IoCartOutline, IoHeart, IoHeartOutline } from "react-icons/io5";
import { useWishlist } from "../../context/useWishlist";
import { getSkinPricing } from "../../utils/skinPricing";
import "./catalog.css";

function Stars({ reviews }) {
  return (
    <div className="catalog-stars-row">
      <span className="catalog-stars">★★★★★</span>
      <span className="catalog-rating-count">({reviews})</span>
    </div>
  );
}

export default function ProductCard({ p, activeCategory, onAddToCart, basePath }) {
  // Use basePath to determine link, e.g. "/skins", "/cases", "/accessories", "/screenprotectors"
  const isSkinCard = basePath === "/skins";
  const skinPricing = isSkinCard ? getSkinPricing(p.id) : null;
  const { isWishlisted, toggleWishlist } = useWishlist();
  const productIsWishlisted = isWishlisted(p.id, basePath);

  return (
    <div className={`catalog-card ${isSkinCard ? "catalog-card-skin" : ""}`}>
      {isSkinCard && (
        <button
          type="button"
          className={`catalog-wishlist-btn ${productIsWishlisted ? "catalog-wishlist-btn-active" : ""}`}
          aria-label={`${productIsWishlisted ? "Remove" : "Add"} ${p.title} ${productIsWishlisted ? "from" : "to"} wishlist`}
          aria-pressed={productIsWishlisted}
          onClick={() => toggleWishlist({ product: p, basePath, category: activeCategory })}
        >
          {productIsWishlisted ? <IoHeart /> : <IoHeartOutline />}
        </button>
      )}
      <Link to={`${basePath}/${p.id}?category=${activeCategory}`} className="catalog-card-link-wrapper" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
        <div className="catalog-card-media">
          {p.tag && (
            <span className={`catalog-tag ${p.tag === "HOT" ? "catalog-tag-hot" : ""}`}>
              {p.tag}
            </span>
          )}
          {isSkinCard ? (
            <span className="catalog-skin-phone-frame">
              <img src={p.img} alt={p.title} loading="lazy" />
            </span>
          ) : (
            <img src={p.img} alt={p.title} loading="lazy" />
          )}
        </div>
      </Link>
      <div className="catalog-card-body">
        <Link to={`${basePath}/${p.id}?category=${activeCategory}`} style={{ display: 'block', color: 'inherit', textDecoration: 'none', marginBottom: '10px' }}>
          <Stars rating={p.rating} reviews={p.reviews} />
          <h3 style={{ margin: '6px 0' }}>{p.title}</h3>
          {isSkinCard ? (
            <div className="catalog-card-price catalog-skin-price-offer">
              <span className="catalog-skin-mrp">{skinPricing.mrp.toLocaleString()}</span>
              <span className="catalog-skin-sale-price">{"\u20B9"}{skinPricing.price.toLocaleString()}</span>
            </div>
          ) : (
            <div className="catalog-card-price">{p.price}</div>
          )}
        </Link>
        {onAddToCart && (
          <button className="catalog-add-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart(p); }}>
            <IoCartOutline /> Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
