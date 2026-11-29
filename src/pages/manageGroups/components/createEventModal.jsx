import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  AlignLeft,
  X,
  Plus,
  Repeat,
  Calendar,
  Check,
  LoaderCircle,
  Pencil
} from "lucide-react";

import "../../../styles/createEventModal.css";

const repeatOptions = [
  { value: "none", label: "One-time", detail: "Single event" },
  { value: "daily", label: "Daily", detail: "Every day" },
  { value: "weekly", label: "Weekly", detail: "Every week" },
  { value: "monthly", label: "Monthly", detail: "Every month" }
];

export default function CreateEventModal({
  onClose,
  onCreate,
  event,
  errorMessage
}) {
  const [name, setName] = useState(event?.name ?? "");
  const [description, setDescription] = useState(event?.description ?? "");
  const [date, setDate] = useState(event?.date ?? "");
  const [time, setTime] = useState(event?.time?.slice(0, 5) ?? "");
  const [location, setLocation] = useState(event?.location ?? "");
  const [recurrenceType, setRecurrenceType] = useState("none");
  const [repeatUntil, setRepeatUntil] = useState("");
  const [editScope, setEditScope] = useState("single");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValid =
    name.trim() &&
    date &&
    time &&
    location.trim() &&
    (event ||
      recurrenceType === "none" ||
      (repeatUntil && repeatUntil >= date));

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting || !isValid) return;

    setIsSubmitting(true);

    try {
      await onCreate({
        id: crypto.randomUUID(),
        name: name.trim(),
        description,
        date,
        time,
        location: location.trim(),
        recurrenceType,
        repeatUntil:
          recurrenceType === "none" ? null : repeatUntil,
        editScope
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="su-event-overlay"
      onClick={isSubmitting ? undefined : onClose}
    >
      <div
        className="su-event-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="su-event-title"
        onClick={e => e.stopPropagation()}
      >
        <header className="su-event-hero">

          <button
            type="button"
            className="su-event-close"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close"
          >
            <X size={21} />
          </button>

          <div className="su-event-brand">
            <CalendarDays size={16} />
            SQUADUP EVENT PLANNER
          </div>

          <h2 id="su-event-title">
            {event ? "Refine your plans." : "Make it happen."}
          </h2>

          <p>
            {event
              ? "Update the details of your upcoming gathering."
              : "Bring your squad together for something memorable."}
          </p>

          <CalendarDays className="su-event-decoration" />

        </header>

        <form
          className="su-event-form"
          onSubmit={handleSubmit}
        >

          <fieldset disabled={isSubmitting}>

            <div className="su-event-section-title">
              <span>01</span>
              Event details
            </div>

            <div className="su-event-field">
              <label htmlFor="su-event-name">
                <Calendar size={17} />
                Event name
              </label>

              <input
                id="su-event-name"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Weekend Football Match"
                required
              />
            </div>

            <div className="su-event-field">
              <label htmlFor="su-event-description">
                <AlignLeft size={17} />
                Description
                <small>Optional</small>
              </label>

              <textarea
                id="su-event-description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="What have you planned for your squad?"
              />
            </div>

            <div className="su-event-section-title">
              <span>02</span>
              When and where
            </div>

            <div className="su-event-datetime">

              <div className="su-event-field">
                <label htmlFor="su-event-date">
                  <CalendarDays size={17} />
                  Date
                </label>

                <input
                  id="su-event-date"
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  disabled={
                    !!event?.recurrence_id &&
                    editScope === "series"
                  }
                  required
                />
              </div>

              <div className="su-event-field">
                <label htmlFor="su-event-time">
                  <Clock size={17} />
                  Time
                </label>

                <input
                  id="su-event-time"
                  type="time"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="su-event-field">
              <label htmlFor="su-event-location">
                <MapPin size={17} />
                Location
              </label>

              <input
                id="su-event-location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Where are you meeting?"
                required
              />
            </div>

            {!event && (
              <>
                <div className="su-event-section-title">
                  <span>03</span>
                  Event frequency
                </div>

                <div className="su-repeat-grid">

                  {repeatOptions.map(option => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={
                        recurrenceType === option.value
                      }
                      className={`su-repeat-option ${
                        recurrenceType === option.value
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        setRecurrenceType(option.value)
                      }
                    >
                      {option.value === "none"
                        ? <Calendar size={21} />
                        : <Repeat size={21} />}

                      <strong>{option.label}</strong>
                      <small>{option.detail}</small>

                      {recurrenceType === option.value && (
                        <Check
                          size={14}
                          className="su-repeat-check"
                        />
                      )}
                    </button>
                  ))}

                </div>

                {recurrenceType !== "none" && (
                  <div className="su-event-field">
                    <label htmlFor="su-event-until">
                      <Repeat size={17} />
                      Repeat until
                    </label>

                    <input
                      id="su-event-until"
                      type="date"
                      value={repeatUntil}
                      min={date}
                      onChange={e =>
                        setRepeatUntil(e.target.value)
                      }
                      required
                    />
                  </div>
                )}
              </>
            )}

            {event?.recurrence_id && (
              <>
                <div className="su-event-section-title">
                  <span>03</span>
                  Apply changes to
                </div>

                <div className="su-event-scope">

                  <button
                    type="button"
                    aria-pressed={editScope === "single"}
                    className={
                      editScope === "single" ? "selected" : ""
                    }
                    onClick={() => setEditScope("single")}
                  >
                    <Calendar size={19} />
                    This event only
                  </button>

                  <button
                    type="button"
                    aria-pressed={editScope === "series"}
                    className={
                      editScope === "series" ? "selected" : ""
                    }
                    onClick={() => setEditScope("series")}
                  >
                    <Repeat size={19} />
                    All upcoming events in this series
                  </button>

                </div>
              </>
            )}

          </fieldset>

          {errorMessage && (
            <div className="su-event-error" role="alert">
              {errorMessage}
            </div>
          )}

          <footer className="su-event-footer">

            <div className="su-event-summary">
              <CalendarDays size={23} />

              <div>
                <strong>{date || "Choose a date"}</strong>
                <small>{time || "Choose a time"}</small>
              </div>
            </div>

            <div className="su-event-actions">

              <button
                type="button"
                className="su-event-cancel"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="su-event-submit"
                disabled={isSubmitting || !isValid}
              >
                {isSubmitting ? (
                  <LoaderCircle
                    size={19}
                    className="su-event-spinner"
                  />
                ) : event ? (
                  <Pencil size={18} />
                ) : (
                  <Plus size={20} />
                )}

                {isSubmitting
                  ? event ? "Saving..." : "Creating..."
                  : event ? "Save Changes" : "Create Event"}
              </button>

            </div>
          </footer>

        </form>
      </div>
    </div>
  );
}