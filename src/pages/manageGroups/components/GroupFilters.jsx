import { useTranslation } from "react-i18next";
import { Search, X, LayoutGrid } from "lucide-react";
import hobbyImages from "../../../data/hobbyImages";

export default function GroupFilters({
  searchQuery,
  setSearchQuery,
  selectedHobby,
  setSelectedHobby
}) {
  const { t, i18n } = useTranslation();
  const hobbies = Object.keys(hobbyImages);

  return (
    <div className="su-group-filters">

      <div className="su-group-search">
        <Search size={20} />

        <input
          type="text"
          placeholder={t("ui.search_your_communities")}
          aria-label={t("ui.search_groups")}
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />

        {searchQuery && (
          <button
            type="button"
            aria-label={t("ui.clear_search")}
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
          <LayoutGrid size={15} />{t("ui.all_hobbies")}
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
            {t("ui." + hobby.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: hobby })}
          </button>
        ))}

      </div>

    </div>
  );
}