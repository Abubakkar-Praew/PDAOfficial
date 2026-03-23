"use client";

export default function FilterSidebar({
  categories = [],
  selectedCategory,
  onCategoryChange,
  sortOptions = [],
  selectedSort,
  onSortChange,
  onSearch,
  searchValue,
}) {
  const onCategoryClick = (slug) => {
    onCategoryChange?.(slug === selectedCategory ? "" : slug);
  };

  return (
    <aside style={{ width: "100%", maxWidth: "320px" }}>
      <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div>
          <label htmlFor="tools-search" style={{ fontWeight: 700, display: "block", marginBottom: "0.5rem" }}>
            Search tools
          </label>
          <input
            id="tools-search"
            value={searchValue}
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder="Search by name or tag"
            className="card"
            style={{
              width: "100%",
              padding: "0.8rem 0.9rem",
              borderRadius: "999px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              outline: "none",
            }}
          />
        </div>

        <div>
          <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Category</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {categories.slice(0, 12).map((category) => (
              <button
                key={category.slug}
                type="button"
                className={
                  category.slug === selectedCategory ? "button button--primary" : "button button--secondary"
                }
                style={{ padding: "0.55rem 0.9rem", fontSize: "0.85rem" }}
                onClick={() => onCategoryClick(category.slug)}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>


        <div>
          <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Sort</p>
          <select
            value={selectedSort}
            onChange={(event) => onSortChange?.(event.target.value)}
            style={{
              width: "100%",
              padding: "0.85rem 0.9rem",
              borderRadius: "999px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: "1rem",
            }}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
}
