import { useStudents } from "../context/StudentContext";

interface SearchBarProps {
    placeholder?: string;
}

const SearchBar = ({ placeholder = "Search..." }: SearchBarProps) => {
    const { query, setQuery } = useStudents();

    return (
        <div className="search-bar">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
            />
            {query && (
                <button
                    type="button"
                    className="search-clear"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                > x </button>
            )}
        </div>
    );
};

export default SearchBar;