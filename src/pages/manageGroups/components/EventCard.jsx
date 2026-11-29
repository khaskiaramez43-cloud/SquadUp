import { useState } from "react";

import {
  Clock,
  MapPin,
  Check,
  X,
  Minus,
  Users,
  Pencil,
  Ban,
  ChevronDown,
  Repeat,
  MoreHorizontal
} from "lucide-react";

export default function EventCard({
  event,
  onResponse,
  currentUserId,
  onEdit,
  canEdit,
  onCancel
}) {
  const [responseError, setResponseError] = useState("");
  const [isResponding, setIsResponding] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const participants = event.participants ?? [];

  const isCancelled = event.status === "cancelled";

  const accepted = participants.filter(
    p => p.status === "yes"
  ).length;

  const declined = participants.filter(
    p => p.status === "no"
  ).length;

  const pending = participants.filter(
    p => p.status === "pending"
  ).length;

  const currentParticipant = participants.find(
    member => member.id === currentUserId
  );

  const date = new Date(event.date + "T00:00:00");

  const day = date.getDate();

  const month = date.toLocaleDateString("en-US", {
    month: "short"
  });

  const weekday = date.toLocaleDateString("en-US", {
    weekday: "long"
  });

  async function handleResponse(status) {
    if (
      isResponding ||
      isCancelled ||
      !currentParticipant
    ) return;

    setResponseError("");
    setIsResponding(true);

    try {
      await onResponse(
        event.id,
        currentUserId,
        status
      );

    } catch (error) {
      setResponseError(
        error.message || "Failed to update response."
      );

    } finally {
      setIsResponding(false);
    }
  }

  return (
    <article
      className={`sg-event-card ${
        isCancelled ? "cancelled" : ""
      }`}
    >

      {/* EVENT HEADER */}

      <div className="sg-event-top">

        <div className="sg-event-date">

          <span>{month}</span>
          <strong>{day}</strong>
          <small>{date.getFullYear()}</small>

        </div>

        <div className="sg-event-information">

          <div className="sg-event-title">

            <h3>{event.name}</h3>

            {isCancelled && (
              <span className="sg-cancelled-label">
                Cancelled
              </span>
            )}

            {event.recurrence_id && (
              <span
                className="sg-recurring-label"
                title="Recurring event"
              >
                <Repeat size={14} />
                Recurring
              </span>
            )}

          </div>

          <div className="sg-event-meta">

            <span>
              <Clock size={15} />

              {weekday} · {event.time?.slice(0, 5)}
            </span>

            <span>
              <MapPin size={15} />

              {event.location}
            </span>

          </div>

        </div>

        {/* EDIT AND CANCEL MENU */}

        {canEdit && !isCancelled && (
          <div className="sg-event-actions-wrapper">

            <button
              className="sg-icon-button"
              aria-label="Event options"
              aria-expanded={showActions}
              onClick={() =>
                setShowActions(prev => !prev)
              }
            >
              <MoreHorizontal size={21} />
            </button>

            {showActions && (
              <div className="sg-settings-menu">

                <button
                  onClick={() => {
                    setShowActions(false);
                    onEdit(event);
                  }}
                >
                  <Pencil size={15} />
                  Edit Event
                </button>

                <button
                  className="sg-danger-action"
                  onClick={() => {
                    setShowActions(false);
                    onCancel(event);
                  }}
                >
                  <Ban size={15} />
                  Cancel Event
                </button>

              </div>
            )}

          </div>
        )}

      </div>

      {/* DESCRIPTION */}

      {event.description && (
        <p className="sg-event-description">
          {event.description}
        </p>
      )}

      {/* PARTICIPATION SUMMARY */}

      <div className="sg-participation-summary">

        <div className="sg-summary-item going">
          <Check size={16} />
          <strong>{accepted}</strong>
          <span>Going</span>
        </div>

        <div className="sg-summary-item declined">
          <X size={16} />
          <strong>{declined}</strong>
          <span>Declined</span>
        </div>

        <div className="sg-summary-item pending">
          <Minus size={16} />
          <strong>{pending}</strong>
          <span>Pending</span>
        </div>

      </div>

      {/* PARTICIPATION PROGRESS */}

      {participants.length > 0 && (
        <div className="sg-participation-bar">

          <div
            className="going"
            style={{
              width: `${accepted / participants.length * 100}%`
            }}
          />

          <div
            className="declined"
            style={{
              width: `${declined / participants.length * 100}%`
            }}
          />

          <div
            className="pending"
            style={{
              width: `${pending / participants.length * 100}%`
            }}
          />

        </div>
      )}

      {/* PERSONAL RESPONSE */}

      {!isCancelled && currentParticipant && (

        <div className="sg-personal-response">

          <span>Your response</span>

          <div className="sg-response-options">

            <button
              className={`going ${
                currentParticipant.status === "yes"
                  ? "active"
                  : ""
              }`}
              disabled={isResponding}
              aria-pressed={
                currentParticipant.status === "yes"
              }
              onClick={() => handleResponse("yes")}
            >
              <Check size={17} />
              Going
            </button>

            <button
              className={`declined ${
                currentParticipant.status === "no"
                  ? "active"
                  : ""
              }`}
              disabled={isResponding}
              aria-pressed={
                currentParticipant.status === "no"
              }
              onClick={() => handleResponse("no")}
            >
              <X size={17} />
              Not Going
            </button>

            <button
              className={`pending ${
                currentParticipant.status === "pending"
                  ? "active"
                  : ""
              }`}
              disabled={isResponding}
              aria-pressed={
                currentParticipant.status === "pending"
              }
              onClick={() => handleResponse("pending")}
            >
              <Minus size={17} />
              Pending
            </button>

          </div>

        </div>

      )}

      {responseError && (
        <p className="sg-response-error" role="alert">
          {responseError}
        </p>
      )}

      {/* EXPAND PARTICIPANTS */}

      <button
        className="sg-participants-toggle"
        aria-expanded={showParticipants}
        onClick={() =>
          setShowParticipants(prev => !prev)
        }
      >

        <Users size={17} />

        <span>
          Participants ({participants.length})
        </span>

        <ChevronDown
          size={18}
          className={
            showParticipants ? "expanded" : ""
          }
        />

      </button>

      {showParticipants && (

        <div className="sg-event-participants">

          {participants.length === 0 && (
            <p>No participants yet.</p>
          )}

          {participants.map((member, index) => (

            <div
              className="sg-participant-row"
              key={member.id}
            >

              <div
                className={`sg-member-avatar avatar-${index % 5}`}
              >
                {member.username
                  ?.charAt(0)
                  .toUpperCase() || "?"}
              </div>

              <span className="sg-participant-name">

                {member.username || "Unknown user"}

                {member.id === currentUserId && (
                  <small> (You)</small>
                )}

              </span>

              {member.status === "yes" ? (

                <span className="sg-participant-status going">
                  <Check size={14} />
                  Going
                </span>

              ) : member.status === "no" ? (

                <span className="sg-participant-status declined">
                  <X size={14} />
                  Declined
                </span>

              ) : (

                <span className="sg-participant-status pending">
                  <Minus size={14} />
                  Pending
                </span>

              )}

            </div>

          ))}

        </div>

      )}

    </article>
  );
}