import type { SortOption } from "./StudentCard"

export interface SortControlsProps {
  value: SortOption;
  onChange: (option: SortOption) => void;
}

const options: { key: SortOption; label: string }[] = [
  { key: "default", label: "Default" },
  { key: "name", label: "Name (A-Z)" },
  { key: "gpa", label: "GPA (High-Low)" },
];

const SortControls = ({ value, onChange }: SortControlsProps) => {
  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by:</span>
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          className={`sort-btn ${value === option.key ? "active" : ""}`}
          onClick={() => onChange(option.key)}
          aria-pressed={value === option.key}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default SortControls;