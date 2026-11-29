import { useTranslation } from "react-i18next";

import { useState } from "react";

export default function CancelEventModal({
  event,
  onClose,
  onCancel
}) {
  const { t, i18n } = useTranslation();
  const [scope, setScope] = useState("single");

  return (
    <div className="edit-group-overlay">
      <div className="edit-group-modal">
        <h2>{t("ui.cancel_event")}</h2>

        <p>{t("ui.are_you_sure_you_want_to_cancel")} {event.name}?</p>

        {event.recurrence_id && (
          <div className="cancel-event-options">
            <label>
              <input
                type="radio"
                name="cancelScope"
                checked={scope === "single"}
                onChange={() => setScope("single")}
              />{t("ui.this_event_only")}
            </label>

            <label>
              <input
                type="radio"
                name="cancelScope"
                checked={scope === "series"}
                onChange={() => setScope("series")}
              />{t("ui.all_upcoming_events_in_this_series")}
            </label>
          </div>
        )}

        <div className="edit-group-actions">
          <button onClick={onClose}>{t("ui.go_back")}
          </button>

          <button
            className="confirm-cancel-btn"
            onClick={() => onCancel(event, scope)}
          >{t("ui.confirm_cancellation")}
          </button>
        </div>
      </div>
    </div>
  );
}
