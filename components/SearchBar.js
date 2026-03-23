"use client";

import { useState } from "react";

export default function SearchBar({
  placeholder = "Search...",
  onSearch,
  className = "",
  categories = [],
}) {
  const [input, setInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const runSearch = () => {
    const term = input.trim();
    if (!term && !selectedCategory) return;
    onSearch?.({ term, category: selectedCategory });
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      runSearch();
    }
  };

  const searchBarClassName = className ? `searchbar ${className}` : "searchbar";

  return (
    <div className={searchBarClassName}>
      <input
        type="text"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="searchbar__input"
      />

      <select
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
        className="searchbar__select"
        aria-label="Select category"
      >
        <option value="">Category</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.title}
          </option>
        ))}
      </select>

      <button type="button" className="button button--primary searchbar__action" onClick={runSearch}>
        Search
      </button>
    </div>
  );
}
