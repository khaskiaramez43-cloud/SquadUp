import { useTranslation } from "react-i18next";
import { Users, ArrowRight, Plus } from "lucide-react";

function MyGroups({ groups = [], onViewAll }) {
  const { t } = useTranslation();
  return (
    <section className="profile-card my-groups">
      <div className="profile-card-heading">
        <h2>
          <Users size={23} />
          {t("profile.groups")} ({groups.length})
        </h2>

        <button className="profile-view-all" onClick={onViewAll}>
          {t("profile.viewAll")} <ArrowRight size={16} />
        </button>
      </div>

      <div className="groups-grid">
        {groups.map((group) => (
          <article className="group-card" key={group.id}>
            <img src={group.image} alt={group.name} />

            <div className="group-details">
              <h3>{group.name}</h3>

              <p>
                <Users size={15} />
                {group.members} {t("profile.members")}
              </p>
            </div>
          </article>
        ))}

        <button
          className="create-group-card"
          disabled
          title={t("profile.groupComingSoon")}
        >
          <Plus size={35} />
          <span>{t("profile.createGroup")}</span>
        </button>
      </div>

      {groups.length === 0 && (
        <p className="groups-empty-message">
          {t("profile.noGroups")}
        </p>
      )}
    </section>
  );
}

export default MyGroups;
