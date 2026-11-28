import { useTranslation } from "react-i18next";
import { CalendarDays, Users, ArrowRight } from "lucide-react";

function JoinedActivities({ activities = [], onViewAll }) {
  const { t } = useTranslation();
  return (
    <section className="profile-card joined-activities">
      <div className="profile-card-heading">
        <h2>
          <CalendarDays size={23} />
          {t("profile.joinedActivities")} ({activities.length})
        </h2>

        <button className="profile-view-all" onClick={onViewAll}>
          {t("profile.viewAll")} <ArrowRight size={16} />
        </button>
      </div>

      {activities.length === 0 ? (
        <div className="profile-empty-state">
          <CalendarDays size={40} />
          <h3>{t("profile.noActivities")}</h3>
          <p>{t("profile.activitiesEmpty")}</p>
        </div>
      ) : (
        <div className="activities-grid">
          {activities.map((activity) => (
            <article className="activity-card" key={activity.id}>
              <img src={activity.image} alt={activity.title} />

              <div className="activity-details">
                <h3>{activity.title}</h3>

                <p>
                  <Users size={16} />
                  {activity.members}/{activity.capacity}
                </p>

                <p>
                  <CalendarDays size={16} />
                  {activity.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default JoinedActivities;
