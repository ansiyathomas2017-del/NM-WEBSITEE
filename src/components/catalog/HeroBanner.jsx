import React from "react";
import "./catalog.css";

export default function HeroBanner({ bgImage, badgeText, title, description, rightContent }) {
  return (
    <section className="catalog-hero">
      <div className="catalog-hero-bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="catalog-hero-overlay" />
      
      {/* If there's right content (like in Cases), we use grid. Otherwise flex column for Skins/Accessories */}
      {rightContent ? (
        <>
          <div className="catalog-hero-left">
            {badgeText && <span className="catalog-hero-badge">{badgeText}</span>}
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className="catalog-hero-right">
            {rightContent}
          </div>
        </>
      ) : (
        <div className="catalog-hero-content">
          {badgeText && <span className="catalog-hero-badge">{badgeText}</span>}
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      )}
    </section>
  );
}
