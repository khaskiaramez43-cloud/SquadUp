import { useTranslation } from "react-i18next";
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
  const { t, i18n } = useTranslation();
  if (!activity) return null;

  const participants = activity.participants ?? [];
  const isJoined = participants.includes(t("ui.you"));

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
            aria-label={t("ui.close_activity")}
          >
            <X size={21} />
          </button>

          <div className="su-activity-heading">

            <span className="su-activity-hobby">
              {t("ui." + activity.hobby.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: activity.hobby })}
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
                <span>{t("ui.participants")}</span>
              </div>

              <strong>
                {participants.length}
                <span> / {activity.maxParticipants}</span>
              </strong>

            </div>

            <div
              className="su-activity-progress"
              role="progressbar"
              aria-label={t("ui.activity_capacity")}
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
                ? t("ui.this_activity_is_full")
                : `${availableSpots} ${
                    availableSpots === 1 ? "spot" : "spots"
                  } available`}
            </p>

          </div>

          {/* PARTICIPANTS LIST */}

          <div className="su-activity-members">

            <h3>{t("ui.who_s_joining")}</h3>

            {participants.length === 0 ? (

              <div className="su-activity-empty">

                <div className="su-activity-empty-icon">
                  <Users size={30} />
                </div>

                <h4>{t("ui.no_participants_yet")}</h4>

                <p>{t("ui.be_the_first_to_join_this_activity")}</p>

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
                        <CheckCircle2 size={15} />{t("ui.joined")}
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
                <UserMinus size={20} />{t("ui.leave_activity")}
              </button>

            ) : (

              <button
                className="su-activity-join"
                disabled={isFull}
                onClick={() => onJoin(activity.id)}
              >
                <UserPlus size={20} />

                {isFull
                  ? t("ui.activity_full")
                  : t("ui.join_activity")}

              </button>

            )}

          </div>

        </div>

      </section>
    </section>
  );
}