import {
  X,
  Users,
  UserPlus,
  UserMinus,
  UserRound,
  CheckCircle2
} from "lucide-react";

import hobbyImages from "../../data/hobbyImages";
import "../../styles/activityModal.css";

export default function ActivityModal({
  activity,
  onClose,
  onJoin,
  onLeave
}) {
  if (!activity) return null;

  const participants = activity.participants ?? [];
  const isJoined = participants.includes("You");

  const isFull =
    participants.length >= activity.maxParticipants;

  const availableSpots = Math.max(
    0,
    activity.maxParticipants - participants.length
  );

  const progress = activity.maxParticipants > 0
    ? Math.min(
        100,
        (participants.length / activity.maxParticipants) * 100
      )
    : 0;

  return (
    <section
      className="su-activity-overlay"
      onClick={onClose}
    >
      <section
        className="su-activity-modal"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="activity-title"
      >

        {/* ACTIVITY BANNER */}

        <div
          className="su-activity-banner"
          style={{
            backgroundImage: hobbyImages[activity.hobby]
              ? `linear-gradient(
                  0deg,
                  #211a34 0%,
                  #100d1e30 70%
                ), url("${hobbyImages[activity.hobby]}")`
              : undefined
          }}
        >

          <button
            className="su-activity-close"
            onClick={onClose}
            aria-label="Close activity"
          >
            <X size={21} />
          </button>

          <div className="su-activity-heading">

            <span className="su-activity-hobby">
              {activity.hobby}
            </span>

            <h2 id="activity-title">
              {activity.name}
            </h2>

          </div>

        </div>

        {/* MODAL CONTENT */}

        <div className="su-activity-content">

          {/* PARTICIPATION */}

          <div className="su-activity-capacity">

            <div className="su-activity-capacity-header">

              <div className="su-activity-capacity-title">
                <Users size={21} />
                <span>Participants</span>
              </div>

              <strong>
                {participants.length}
                <span> / {activity.maxParticipants}</span>
              </strong>

            </div>

            <div
              className="su-activity-progress"
              role="progressbar"
              aria-label="Activity capacity"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="su-activity-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="su-activity-spots">
              {isFull
                ? "This activity is full"
                : `${availableSpots} ${
                    availableSpots === 1 ? "spot" : "spots"
                  } available`}
            </p>

          </div>

          {/* PARTICIPANTS LIST */}

          <div className="su-activity-members">

            <h3>Who's joining?</h3>

            {participants.length === 0 ? (

              <div className="su-activity-empty">

                <div className="su-activity-empty-icon">
                  <Users size={30} />
                </div>

                <h4>No participants yet</h4>

                <p>Be the first to join this activity.</p>

              </div>

            ) : (

              <div className="su-activity-members-list">

                {participants.map((participant, index) => (

                  <div
                    className="su-activity-member"
                    key={index}
                  >

                    <div className="su-activity-avatar">
                      <UserRound size={20} />
                    </div>

                    <span>{participant}</span>

                    {participant === "You" && (
                      <span className="su-activity-you">
                        <CheckCircle2 size={15} />
                        Joined
                      </span>
                    )}

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* JOIN / LEAVE BUTTON */}

          <div className="su-activity-footer">

            {isJoined ? (

              <button
                className="su-activity-leave"
                onClick={() => onLeave(activity.id)}
              >
                <UserMinus size={20} />
                Leave Activity
              </button>

            ) : (

              <button
                className="su-activity-join"
                disabled={isFull}
                onClick={() => onJoin(activity.id)}
              >
                <UserPlus size={20} />

                {isFull
                  ? "Activity Full"
                  : "Join Activity"}

              </button>

            )}

          </div>

        </div>

      </section>
    </section>
  );
}