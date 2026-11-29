
import ActivityCard from "./ActivityCard";

export default function Activities({
  selectedHobby,
  displayedActivities = [],
  hobbyImages,
  onOpen,
  onRemove,
  onAdd
}) {
  return (
    <section className="activitiesContainer">
      <section
        className={`nearbyHeader ${
          selectedHobby
            ? `theme-${selectedHobby.toLowerCase()}`
            : ""
        }`}
      >
        <h2>Find Activities Nearby</h2>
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
            <h3>Add Activity</h3>
          </section>
        )}
      </section>
    </section>
  );
}
