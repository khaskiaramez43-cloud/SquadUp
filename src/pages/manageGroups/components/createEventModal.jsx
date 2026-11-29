import { useTranslation } from "react-i18next";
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
  const { t, i18n } = useTranslation();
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
            aria-label={t("ui.close")}
          >
            <X size={21} />
          </button>

          <div className="su-event-brand">
            <CalendarDays size={16} />{t("ui.squadup_event_planner")}
          </div>

          <h2 id="su-event-title">
            {event ? t("ui.refine_your_plans") : t("ui.make_it_happen")}
          </h2>

          <p>
            {event
              ? t("ui.update_the_details_of_your_upcoming_gathering")
              : t("ui.bring_your_squad_together_for_something_memorable")}
          </p>

          <CalendarDays className="su-event-decoration" />

        </header>

        <form
          className="su-event-form"
          onSubmit={handleSubmit}
        >

          <fieldset disabled={isSubmitting}>

            <div className="su-event-section-title">
              <span>01</span>{t("ui.event_details")}
            </div>

            <div className="su-event-field">
              <label htmlFor="su-event-name">
                <Calendar size={17} />{t("ui.event_name")}
              </label>

              <input
                id="su-event-name"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={t("ui.e_g_weekend_football_match")}
                required
              />
            </div>

            <div className="su-event-field">
              <label htmlFor="su-event-description">
                <AlignLeft size={17} />{t("ui.description")}
                <small>{t("ui.optional")}</small>
              </label>

              <textarea
                id="su-event-description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder={t("ui.what_have_you_planned_for_your_squad")}
              />
            </div>

            <div className="su-event-section-title">
              <span>02</span>{t("ui.when_and_where")}
            </div>

            <div className="su-event-datetime">

              <div className="su-event-field">
                <label htmlFor="su-event-date">
                  <CalendarDays size={17} />{t("ui.date")}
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
                  <Clock size={17} />{t("ui.time")}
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
                <MapPin size={17} />{t("ui.location")}
              </label>

              <input
                id="su-event-location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder={t("ui.where_are_you_meeting")}
                required
              />
            </div>

            {!event && (
              <>
                <div className="su-event-section-title">
                  <span>03</span>{t("ui.event_frequency")}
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

                      <strong>{t("ui." + option.label.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: option.label })}</strong>
                      <small>{t("ui." + option.detail.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: option.detail })}</small>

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
                      <Repeat size={17} />{t("ui.repeat_until")}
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
                  <span>03</span>{t("ui.apply_changes_to")}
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
                    <Calendar size={19} />{t("ui.this_event_only")}
                  </button>

                  <button
                    type="button"
                    aria-pressed={editScope === "series"}
                    className={
                      editScope === "series" ? "selected" : ""
                    }
                    onClick={() => setEditScope("series")}
                  >
                    <Repeat size={19} />{t("ui.all_upcoming_events_in_this_series")}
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
                <strong>{date || t("ui.choose_a_date")}</strong>
                <small>{time || t("ui.choose_a_time")}</small>
              </div>
            </div>

            <div className="su-event-actions">

              <button
                type="button"
                className="su-event-cancel"
                onClick={onClose}
                disabled={isSubmitting}
              >{t("ui.cancel")}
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
                  ? event ? t("ui.saving") : t("ui.creating")
                  : event ? t("ui.save_changes") : t("ui.create_event")}
              </button>

            </div>
          </footer>

        </form>
      </div>
    </div>
  );
}