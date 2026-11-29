import { useTranslation } from "react-i18next";

import ActivityCard from "./ActivityCard";

export default function Activities({
  selectedHobby,
  displayedActivities = [],
  hobbyImages,
  onOpen,
  onRemove,
  onAdd
}) {
  const { t, i18n } = useTranslation();
  return (
    <section className="activitiesContainer">
      <section
        className={`nearbyHeader ${
          selectedHobby
            ? `theme-${selectedHobby.toLowerCase()}`
            : ""
        }`}
      >
        <h2>{t("ui.find_activities_nearby")}</h2>
      </section>

      <section className="activitiesGrid">
        {displayedActivities.map(activity => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            hobbyImages={hobbyImages}
            onOpen={onOpen}
            onRemove={onRemove}
          />
        ))}

        {selectedHobby && (
          <section
            className="addActivityCard"
            onClick={onAdd}
          >
            <span>+</span>
            <h3>{t("ui.add_activity")}</h3>
          </section>
        )}
      </section>
    </section>
  );
}
