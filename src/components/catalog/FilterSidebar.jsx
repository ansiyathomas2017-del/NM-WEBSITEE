import React, { useState } from "react";
import { IoChevronUp, IoChevronDown } from "react-icons/io5";
import "./catalog.css";

export default function FilterSidebar({ filterGroups }) {
  // We manage the open/closed state of each filter group internally here,
  // or we can just keep them all open by default.
  // filterGroups is an array of objects: 
  // { title: 'Device Type', type: 'checkbox', items: [{ name, count, checked }], onChange: (name) => void }
  // { title: 'Materials', type: 'chip', items: [{ name, checked }], onChange: (name) => void }
  // { title: 'Colors', type: 'color', items: [{ colorHex, checked }], onChange: (color) => void }

  const [openGroups, setOpenGroups] = useState(
    filterGroups.reduce((acc, group, idx) => ({ ...acc, [idx]: true }), {})
  );

  const toggleGroup = (idx) => {
    setOpenGroups((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <aside className="catalog-sidebar">
      {filterGroups.map((group, idx) => {
        const isOpen = openGroups[idx];
        return (
          <div className="catalog-filter-group" key={idx}>
            <div className="catalog-filter-head" onClick={() => toggleGroup(idx)}>
              <h4>{group.title}</h4>
              {isOpen ? <IoChevronUp className="catalog-caret" /> : <IoChevronDown className="catalog-caret" />}
            </div>

            {/* Checkbox List */}
            {group.type === "checkbox" && (
              <div className={`catalog-filter-list ${isOpen ? "catalog-filter-open" : "catalog-filter-closed"}`}>
                {group.items.map((item) => (
                  <div
                    className="catalog-filter-item"
                    key={item.name}
                    onClick={() => group.onChange(item.name)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        group.onChange(item.name);
                      }
                    }}
                  >
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={item.checked}
                        onChange={() => group.onChange(item.name)}
                        onClick={(event) => event.stopPropagation()}
                        style={{ cursor: 'pointer' }}
                      />
                      {item.name}
                    </label>
                    <span className="catalog-filter-count">{item.count}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Chip Group */}
            {group.type === "chip" && (
              <div className={`catalog-chip-group ${isOpen ? "catalog-filter-open" : "catalog-filter-closed"}`}>
                {group.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={`catalog-chip ${item.checked ? "catalog-chip-active" : ""}`}
                    onClick={() => group.onChange(item.name)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}

            {/* Color Grid */}
            {group.type === "color" && (
              <div className={`catalog-color-grid ${isOpen ? "catalog-filter-open" : "catalog-filter-closed"}`}>
                {group.items.map((item) => (
                  <button
                    key={item.colorHex}
                    type="button"
                    className="catalog-color"
                    style={{ 
                      background: item.colorHex, 
                      border: item.checked ? '2px solid var(--accent)' : '1px solid var(--line)'
                    }}
                    aria-label={`Color ${item.colorHex}`}
                    onClick={() => group.onChange(item.colorHex)}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}
