import { Children, useEffect, useState } from "react";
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
  const productsPerPage = 9;
  const allItems = Children.toArray(children);
  const totalPages = Math.max(1, Math.ceil(allItems.length / productsPerPage));
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategoryName, sortBy, sortedProducts.length]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * productsPerPage;
  const visibleItems = allItems.slice(startIndex, startIndex + productsPerPage);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <main id="products" className="catalog-content">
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
          {visibleItems}
        </div>
      )}

      {sortedProducts.length > 0 && totalPages > 1 && (
        <div className="catalog-pagination" aria-label="Product pages">
          <button
            type="button"
            className="catalog-page-nav"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <div className="catalog-page-list">
            {pageNumbers.map((pageNumber) => (
              <button
                type="button"
                key={pageNumber}
                className={`catalog-page-btn ${currentPage === pageNumber ? "catalog-page-btn-active" : ""}`}
                onClick={() => setCurrentPage(pageNumber)}
                aria-current={currentPage === pageNumber ? "page" : undefined}
              >
                {pageNumber}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="catalog-page-nav"
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}
