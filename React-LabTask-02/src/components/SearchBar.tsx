
interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

const SearchBar = ({ value, onChange, placeholder = "Search...",
}: SearchBarProps) => {

    return (
        <div className="search-bar">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
            {value && (
                <button
                    type="button"
                    className="search-clear"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                > x </button>
            )}
        </div>
    );
};

export default SearchBar;