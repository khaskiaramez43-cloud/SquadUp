import { useTranslation } from "react-i18next";
import { Plus, X, Users } from "lucide-react";

export default function AddActivityForm({
  selectedHobby,
  activityName,
  setActivityName,
  maxParticipants,
  setMaxParticipants,
  onCreate,
  onCancel
}) {
  const { t, i18n } = useTranslation();
  return (
    <form
      className="addActivityForm"
      onSubmit={e => {
        e.preventDefault();
        onCreate();
      }}
    >
      <h3>{t("ui.create")} {selectedHobby}{t("ui.activity")}</h3>

      <label htmlFor="activityName">{t("ui.activity_name")}
      </label>

      <input
        id="activityName"
        type="text"
        placeholder={t("ui.enter_activity_name")}
        value={activityName}
        onChange={e => setActivityName(e.target.value)}
        required
      />

      <label htmlFor="maxParticipants">
        <Users size={16} />{t("ui.maximum_participants")}
      </label>

      <input
        id="maxParticipants"
        type="number"
        min="1"
        step="1"
        value={maxParticipants}
        onChange={e => setMaxParticipants(e.target.value)}
        required
      />

      <button
        type="submit"
        disabled={
          !activityName.trim() ||
          Number(maxParticipants) < 1
        }
      >
        <Plus size={18} />{t("ui.create_activity_")}
      </button>

      <button
        type="button"
        onClick={onCancel}
      >
        <X size={18} />{t("ui.cancel")}
      </button>
    </form>
  );
}