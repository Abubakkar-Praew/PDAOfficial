"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ToolCard from "@/components/ToolCard";

const sortOptions = [
  { label: "Popular", value: "popular" },
  { label: "Newest", value: "newest" },
  { label: "Highest Rated", value: "highest" },
];

const applyFilters = (items, { search, category, sort }, categories) => {
  let results = [...items];

  if (search) {
    const term = search.toLowerCase();
    results = results.filter((tool) => {
      return (
        tool.name.toLowerCase().includes(term) ||
        tool.shortDescription.toLowerCase().includes(term) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(term))
      );
    });
  }

  if (category) {
    const selectedCategory = categories.find((item) => item.slug === category);
    if (selectedCategory) {
      results = results.filter((tool) => tool.category === selectedCategory.title);
    }
  }

  if (sort === "highest") {
    results.sort((a, b) => b.rating - a.rating);
  } else {
    results.sort((a, b) => b.visits - a.visits);
  }

  return results;
};

export default function ToolsExplorer({ tools, categories }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const [searchDraft, setSearchDraft] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    const query = searchParams.get("search") ?? "";
    const cat = searchParams.get("category") ?? "";
    const sortBy = searchParams.get("sort") ?? "popular";
    setSearch(query);
    setSearchDraft(query);
    setCategory(cat);
    setSort(sortBy);
  }, [searchParams]);

  const updateQuery = (newParams) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });

    const queryString = params.toString();
    router.replace(queryString ? `/tools?${queryString}` : "/tools");
  };

  const runSearch = () => {
    const nextSearch = searchDraft.trim();
    setSearch(nextSearch);
    updateQuery({ search: nextSearch });
  };

  const handleCategoryChange = (nextCategory) => {
    const nextSearch = searchDraft.trim();
    setSearch(nextSearch);
    setCategory(nextCategory);
    updateQuery({ search: nextSearch, category: nextCategory });
  };

  const clearFilters = () => {
    setSearch("");
    setSearchDraft("");
    setCategory("");
    setSort("popular");
    router.replace("/tools");
  };

  const selectedCategory = categories.find((item) => item.slug === category);

  const filteredTools = useMemo(() => {
    return applyFilters(tools, { search, category, sort }, categories);
  }, [tools, search, category, sort, categories]);

  return (
    <div style={{ display: "grid", gap: "2rem", marginTop: "2.25rem" }}>
      <div
        style={{
          background: "transparent",
          borderRadius: "0",
          padding: "0",
          border: "none",
          boxShadow: "none",
          display: "grid",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
          <div
            style={{
              flex: "1 1 520px",
              minWidth: "280px",
              display: "flex",
              alignItems: "center",
              gap: "0.9rem",
              padding: "0.95rem 1.1rem",
              borderRadius: "18px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              style={{ width: "1.25rem", height: "1.25rem", color: "var(--muted)", flexShrink: 0 }}
            >
              <path
                d="M10.5 4a6.5 6.5 0 1 0 4.09 11.56l4.42 4.43 1.41-1.42-4.42-4.42A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
                fill="currentColor"
              />
            </svg>
            <input
              type="text"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  runSearch();
                }
              }}
              placeholder="Search services like WriteFlow, PixelCraft, CodeCompass..."
              style={{
                width: "100%",
                border: "none",
                background: "transparent",
                color: "var(--text)",
                outline: "none",
                fontSize: "1.05rem",
              }}
            />
          </div>

          <select
            value={category}
            onChange={(event) => handleCategoryChange(event.target.value)}
            className="searchbar__select"
            aria-label="Select category"
            style={{ flex: "0 1 260px", minWidth: "220px" }}
          >
            <option value="">Category</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="button button--primary"
            onClick={runSearch}
            style={{
              minWidth: "160px",
              padding: "0.95rem 1.4rem",
              boxShadow: "0 18px 40px rgba(79, 70, 229, 0.3)",
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" style={{ width: "1.1rem", height: "1.1rem" }}>
              <path
                d="M10.5 4a6.5 6.5 0 1 0 4.09 11.56l4.42 4.43 1.41-1.42-4.42-4.42A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
                fill="currentColor"
              />
            </svg>
            Search
          </button>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        <div className="text-muted" style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", alignItems: "center" }}>
          <span>{filteredTools.length} listings found</span>
          {selectedCategory && <span>in {selectedCategory.title}</span>}
          {search && <span>for "{search}"</span>}
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
          {(search || category || sort !== "popular") && (
            <button type="button" className="button button--secondary" onClick={clearFilters}>
              Clear filters
            </button>
          )}
          <select
            value={sort}
            onChange={(event) => {
              const nextSort = event.target.value;
              setSort(nextSort);
              updateQuery({ sort: nextSort });
            }}
            style={{
              padding: "0.8rem 1rem",
              borderRadius: "999px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text)",
              fontSize: "0.95rem",
              minWidth: "180px",
            }}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                Sort: {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        }}
      >
        {filteredTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      {filteredTools.length === 0 && (
        <div className="card" style={{ textAlign: "center" }}>
          <h3 style={{ marginTop: 0 }}>No listings found</h3>
          <p className="text-muted">Try another search term or choose a different category.</p>
        </div>
      )}
    </div>
  );
}
