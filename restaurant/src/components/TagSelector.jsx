import React, { useState } from "react";
import { Plus, X } from "lucide-react";

export const PREDEFINED_FOOD_TAGS = [
  "Spicy",
  "Mild",
  "Sweet",
  "Savoury",
  "Creamy",
  "Crispy",
  "Grilled",
  "Smoky",
  "High-Protein",
  "Low-Calorie",
  "Gluten-Free",
  "Dairy-Free",
];

export const PREDEFINED_MOOD_TAGS = [
  "Comfort Food",
  "Light & Fresh",
  "Romantic Dinner",
  "Celebration",
  "Family Feast",
  "Rainy Day",
  "Energy Boost",
  "Quick Bite",
  "Weekend Treat",
  "Late-Night Craving",
];

/**
 * Safely normalizes tag payloads from API responses into a clean string array.
 * Supports JSONB arrays, serialized JSON strings, or comma-separated strings.
 */
export function normalizeTags(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value
      .map((t) => String(t).trim())
      .filter(Boolean);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((t) => String(t).trim()).filter(Boolean);
      }
    } catch {
      // Fall back to comma-separated string
    }
    return trimmed
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

export default function TagSelector({
  id,
  label,
  hint,
  predefinedTags = [],
  selectedTags = [],
  onChange,
  placeholder = "Add a custom tag",
  variant = "food",
}) {
  const [customInput, setCustomInput] = useState("");

  const hasTag = (tag) =>
    selectedTags.some((t) => t.toLowerCase() === tag.toLowerCase());

  const toggleTag = (tag) => {
    if (hasTag(tag)) {
      onChange(selectedTags.filter((t) => t.toLowerCase() !== tag.toLowerCase()));
    } else {
      onChange([...selectedTags, tag]);
    }
  };

  const addCustomTag = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    if (!hasTag(trimmed)) {
      onChange([...selectedTags, trimmed]);
    }
    setCustomInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addCustomTag();
    }
  };

  const removeTag = (tag) => {
    onChange(selectedTags.filter((t) => t !== tag));
  };

  const chipClass =
    variant === "mood" ? "admin-tag-chip admin-tag-chip-mood" : "admin-tag-chip admin-tag-chip-food";

  return (
    <div className="admin-field">
      <div className="d-flex justify-content-between align-items-baseline gap-2">
        <label htmlFor={id} className="admin-label mb-0">
          {label}
        </label>
        <span className="admin-tag-count">
          {selectedTags.length} selected
        </span>
      </div>
      {hint && <p className="admin-tag-hint">{hint}</p>}

      {/* Predefined Tag Options */}
      <div className="admin-tag-options">
        {predefinedTags.map((tag) => {
          const active = hasTag(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`admin-tag-option ${active ? `active active-${variant}` : ""}`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Custom Tag Input */}
      <div className="admin-tag-input-row">
        <input
          id={id}
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="admin-input"
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={addCustomTag}
          className="admin-btn-secondary admin-tag-add-btn"
          disabled={!customInput.trim()}
        >
          <Plus size={14} />
          <span>Add</span>
        </button>
      </div>

      {/* Selected Removable Chips */}
      {selectedTags.length > 0 && (
        <div className="admin-tag-selected" aria-label={`Selected ${label}`}>
          {selectedTags.map((tag) => (
            <span key={tag} className={chipClass}>
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="admin-tag-remove"
                aria-label={`Remove ${tag}`}
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
