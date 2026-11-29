import { useState } from "react";
import { Trash2, Users, LoaderCircle } from "lucide-react";

export default function ActivityCard({
  activity,
  hobbyImages,
  onOpen,
  onRemove
}) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [removeError, setRemoveError] = useState("");

  if (!activity) return null;

  const {
    id,
    name,
    hobby,
    maxParticipants,
    participants = []
  } = activity;

  async function handleRemove(e) {
    e.stopPropagation();

    if (isRemoving) return;

    setRemoveError("");
    setIsRemoving(true);

    try {
      await onRemove(id);
    } catch (error) {
      setRemoveError(
        error.message || "Failed to remove activity."
      );
    } finally {
      setIsRemoving(false);
    }
  }

  return (
    <section
      className="activityCard"
      onClick={() => onOpen(id)}
    >
      <img
        src={hobbyImages?.[hobby]}
        alt={hobby}
        className="activityImage"
      />

      <section className="activityInfo">

        <h3>{name}</h3>

        <p className="activityHobby">
          {hobby}
        </p>

        <p className="activityParticipants">
          <Users size={19} />

          {participants.length} / {maxParticipants} participants
        </p>

        <button
          type="button"
          className="removeActivity"
          onClick={handleRemove}
          disabled={isRemoving}
        >
          {isRemoving ? (
            <LoaderCircle
              size={17}
              className="activitySpinner"
            />
          ) : (
            <Trash2 size={17} />
          )}

          {isRemoving ? "Removing..." : "Remove"}
        </button>

        {removeError && (
          <p
            className="activityRemoveError"
            role="alert"
          >
            {removeError}
          </p>
        )}

      </section>
    </section>
  );
}