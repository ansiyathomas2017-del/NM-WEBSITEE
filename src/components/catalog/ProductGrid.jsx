import React from "react";
import "./catalog.css";

export default function ProductGrid({ 
  searchQuery, 
  sortedProducts, 
  selectedCategoryName, 
  sortBy, 
  setSortBy, 
  onResetFilters,
  children 
}) {
  return (
    <main className="catalog-content">
      {/* Toolbar */}
      <div className="catalog-toolbar">
        <div className="catalog-toolbar-info">
          {searchQuery ? (
            <>Showing results for "<strong>{searchQuery}</strong>" ({sortedProducts.length} items)</>
          ) : (
            <>Showing <strong>{sortedProducts.length}</strong> items {selectedCategoryName ? `for ${selectedCategoryName}` : ""}</>
          )}
        </div>
        <div className="catalog-sort">
          <span>Sort by:</span>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="bestselling">Bestselling</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid or Empty State */}
      {sortedProducts.length === 0 ? (
        <div className="catalog-no-results" style={{ padding: '48px 0', textAlign: 'center', gridColumn: '1 / -1', background: '#f8f9fa', borderRadius: '16px', border: '1px solid var(--line)', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '700', color: 'var(--ink)' }}>No items found</h3>
          <p style={{ color: 'var(--muted)', fontSize: '14px' }}>Try adjusting your filters or search query.</p>
          <button 
            className="catalog-load-btn" 
            style={{ marginTop: '16px', padding: '10px 24px', fontSize: '13px', cursor: 'pointer' }}
            onClick={onResetFilters}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="catalog-grid">
          {children}
        </div>
      )}

      {/* Load More Button */}
      {sortedProducts.length > 0 && (
        <div className="catalog-load">
          <button className="catalog-load-btn">Load More</button>
        </div>
      )}
    </main>
  );
}
