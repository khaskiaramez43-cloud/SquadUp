import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Trash2, Users, LoaderCircle } from "lucide-react";

export default function ActivityCard({
  activity,
  hobbyImages,
  onOpen,
  onRemove
}) {
  const { t, i18n } = useTranslation();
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
        error.message || t("ui.failed_to_remove_activity")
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
          {t("ui." + hobby.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: hobby })}
        </p>

        <p className="activityParticipants">
          <Users size={19} />

          {participants.length} / {maxParticipants}{t("ui.participants_")}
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

          {isRemoving ? t("ui.removing") : t("ui.remove")}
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