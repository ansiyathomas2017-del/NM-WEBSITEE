import React, { useEffect, useMemo, useState } from "react";
import "./catalog.css";

export default function HeroBanner({ bgImage, images, badgeText, title, description, rightContent, showText = true, imageLayout = "single", imageFit = "cover" }) {
  const heroImages = useMemo(() => {
    if (Array.isArray(images) && images.length > 0) return images;
    return bgImage ? [bgImage] : [];
  }, [images, bgImage]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length < 2) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroImages]);

  const showCarousel = heroImages.length > 1;

  const changeSlide = (step) => {
    setActiveIndex((prev) => (prev + step + heroImages.length) % heroImages.length);
  };

  const shouldUseSplitLayout = !showText && imageLayout === "split";
  const imagePair = shouldUseSplitLayout
    ? [heroImages[activeIndex] || heroImages[0], heroImages[(activeIndex + 1) % heroImages.length] || heroImages[0]]
    : [heroImages[activeIndex] || heroImages[0]];

  return (
    <section className="catalog-hero">
      {heroImages.length > 0 && (
        showText || !shouldUseSplitLayout ? (
          <img
            className={`catalog-hero-image ${imageFit === "contain" ? "catalog-hero-image-contain" : ""}`}
            src={heroImages[activeIndex] || heroImages[0]}
            alt=""
          />
        ) : (
          <div className="catalog-hero-image-grid" aria-hidden="true">
            {imagePair.map((src, idx) => (
              <img
                key={`${src}-${idx}`}
                className={`catalog-hero-side-image ${imageFit === "contain" ? "catalog-hero-side-image-contain" : ""}`}
                src={src}
                alt=""
              />
            ))}
          </div>
        )
      )}
      <div className="catalog-hero-overlay" />

      {showCarousel && (
        <>
          <div className="catalog-hero-controls" aria-label="Hero banner controls">
            <button type="button" className="catalog-hero-nav-btn" onClick={() => changeSlide(-1)} aria-label="Previous banner image">
              ←
            </button>
            <button type="button" className="catalog-hero-nav-btn" onClick={() => changeSlide(1)} aria-label="Next banner image">
              →
            </button>
          </div>
          <div className="catalog-hero-dots" aria-label="Banner slide indicators">
            {heroImages.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`catalog-hero-dot ${index === activeIndex ? "catalog-hero-dot-active" : ""}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show banner image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {showText && (rightContent ? (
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
      ))}
    </section>
  );
}
