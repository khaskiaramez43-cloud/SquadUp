import { Search, X, LayoutGrid } from "lucide-react";
import hobbyImages from "../../../data/hobbyImages";

export default function GroupFilters({
  searchQuery,
  setSearchQuery,
  selectedHobby,
  setSelectedHobby
}) {
  const hobbies = Object.keys(hobbyImages);

  return (
    <div className="su-group-filters">

      <div className="su-group-search">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search your communities..."
          aria-label="Search groups"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />

        {searchQuery && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearchQuery("")}
          >
            <X size={17} />
          </button>
        )}
      </div>

      <div className="su-filter-hobbies">

        <button
          type="button"
          aria-pressed={selectedHobby === "All"}
          className={selectedHobby === "All" ? "selected" : ""}
          onClick={() => setSelectedHobby("All")}
        >
          <LayoutGrid size={15} />
          All hobbies
        </button>

        {hobbies.map(hobby => (
          <button
            key={hobby}
            type="button"
            aria-pressed={selectedHobby === hobby}
            className={
              selectedHobby === hobby ? "selected" : ""
            }
            onClick={() =>
              setSelectedHobby(
                selectedHobby === hobby ? "All" : hobby
              )
            }
          >
            <span
              className="su-filter-image"
              style={{
                backgroundImage: `url("${hobbyImages[hobby]}")`
              }}
            />
            {hobby}
          </button>
        ))}

      </div>

    </div>
  );
}