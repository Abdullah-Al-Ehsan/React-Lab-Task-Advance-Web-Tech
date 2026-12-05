import { useStudents } from "../context/StudentContext";
import type { SortOption } from "../types";

const options: { key: SortOption; label: string }[] = [
  { key: "default", label: "Default" },
  { key: "name", label: "Name (A-Z)" },
  { key: "gpa", label: "GPA (High-Low)" },
];

const SortControls = () => {
  const { sortBy, setSortBy } = useStudents();

  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by:</span>
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          className={`sort-btn ${sortBy === option.key ? "active" : ""}`}
          onClick={() => setSortBy(option.key)}
          aria-pressed={sortBy === option.key}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default SortControls;