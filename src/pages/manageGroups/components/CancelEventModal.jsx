
import { useState } from "react";

export default function CancelEventModal({
  event,
  onClose,
  onCancel
}) {
  const [scope, setScope] = useState("single");

  return (
    <div className="edit-group-overlay">
      <div className="edit-group-modal">
        <h2>Cancel Event</h2>

        <p>Are you sure you want to cancel {event.name}?</p>

        {event.recurrence_id && (
          <div className="cancel-event-options">
            <label>
              <input
                type="radio"
                name="cancelScope"
                checked={scope === "single"}
                onChange={() => setScope("single")}
              />
              This event only
            </label>

            <label>
              <input
                type="radio"
                name="cancelScope"
                checked={scope === "series"}
                onChange={() => setScope("series")}
              />
              All upcoming events in this series
            </label>
          </div>
        )}

        <div className="edit-group-actions">
          <button onClick={onClose}>
            Go Back
          </button>

          <button
            className="confirm-cancel-btn"
            onClick={() => onCancel(event, scope)}
          >
            Confirm Cancellation
          </button>
        </div>
      </div>
    </div>
  );
}
