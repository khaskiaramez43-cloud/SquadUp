import { useTranslation } from "react-i18next";
import { Trophy, Users, Star, Footprints, ArrowRight } from "lucide-react";

function Achievements({ points = 0, onViewAll }) {
  const { t } = useTranslation();
  const achievements = [
    {
      id: 1,
      title: t("profile.activeMember"),
      icon: Footprints,
      requiredPoints: 100,
    },
    {
      id: 2,
      title: t("profile.teamPlayer"),
      icon: Users,
      requiredPoints: 250,
    },
    {
      id: 3,
      title: t("profile.activityCreator"),
      icon: Star,
      requiredPoints: 500,
    },
  ];

  const level = Math.floor(points / 500) + 1;
  const currentXP = points % 500;
  const progress = (currentXP / 500) * 100;

  return (
    <section className="profile-card achievements-card">
      <div className="profile-card-heading">
        <h2>
          <Trophy size={23} />
{t("profile.achievements")}        </h2>

        <button className="profile-view-all" onClick={onViewAll}>
          {t("profile.viewAll")} <ArrowRight size={16} />
        </button>
      </div>

      <div className="achievement-list">
        {achievements.map(({ id, title, icon: Icon, requiredPoints }) => (
          <div
            key={id}
            className={`achievement-item ${
              points >= requiredPoints ? "unlocked" : "locked"
            }`}
          >
            <div className="achievement-badge">
              <Icon size={32} />
            </div>

            <span>{title}</span>
          </div>
        ))}
      </div>

      <div className="achievement-level">
        <strong>{t("profile.level")} {level}</strong>
        <span>{currentXP} / 500 {t("profile.xp")}</span>
      </div>

      <div className="achievement-progress">
        <div
          className="achievement-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}

export default Achievements;
