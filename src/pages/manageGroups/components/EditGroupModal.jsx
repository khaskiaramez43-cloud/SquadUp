import { useTranslation } from "react-i18next";

import { useState } from "react";
import hobbyImages from "../../../data/hobbyImages";

export default function EditGroupModal({
  group,
  onClose,
  onSave
}) {
  const { t, i18n } = useTranslation();
  const [name, setName] = useState(group.name);
  const [description, setDescription] = useState(
    group.description || ""
  );
  const [hobby, setHobby] = useState(group.hobby || "");
  const [isSubmitting, setIsSubmitting] = useState(false);



  async function handleSubmit(e) {
  e.preventDefault();

  if (!name.trim() || !hobby || isSubmitting) return;

  setIsSubmitting(true);

  try {
    await onSave({
      name: name.trim(),
      description: description.trim(),
      hobby: hobby
    });
  } finally {
    setIsSubmitting(false);
  }
}
const hobbies = Object.keys(hobbyImages);

  return (
    <div
        className="edit-group-overlay"
        onClick={isSubmitting ? undefined : onClose}
      >
      <div
        className="edit-group-modal"
        onClick={e => e.stopPropagation()}
      >
        <h2>{t("ui.edit_group")}</h2>

        <form onSubmit={handleSubmit}>
          <label>{t("ui.group_name")}</label>

          <input
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <label>{t("ui.description")}</label>

          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <label>{t("ui.group_hobby")}</label>

          <select
            value={hobby}
            onChange={(e) => setHobby(e.target.value)}
            required
          >
            <option value="">{t("ui.select_a_hobby")}</option>

            {hobbies.map((item) => (
              <option key={item} value={item}>
                {t("ui." + item.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: item })}
              </option>
            ))}
          </select>

          <div className="edit-group-actions">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
          >{t("ui.cancel")}
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? t("ui.saving") : t("ui.save_changes")}
          </button>
        </div>
        </form>
      </div>
    </div>
  );
}
