import { useTranslation } from "react-i18next";
import {
  User,
  MapPin,
  Briefcase,
  GraduationCap,
  Link2,
  Pencil,
} from "lucide-react";

function AboutMe({ profile, handleEdit }) {
  const { t } = useTranslation();
  return (
    <section className="profile-card">
      <div className="profile-card-heading">
        <h2>
          <User size={23} />
{t("profile.about")}
        </h2>

        <button
          className="profile-icon-button"
          onClick={handleEdit}
          aria-label={t("profile.editPersonal")}
        >
          <Pencil size={20} />
        </button>
      </div>

      <div className="about-me-details">
        <p>
          <MapPin size={21} />
          {profile.location || t("profile.addLocation")}
        </p>

        <p>
          <Briefcase size={21} />
          {profile.occupation || t("profile.addOccupation")}
        </p>

        <p>
          <GraduationCap size={21} />
          {profile.education || t("profile.addEducation")}
        </p>

        <p>
          <Link2 size={21} />
          {profile.website || t("profile.addWebsite")}
        </p>
      </div>
    </section>
  );
}

export default AboutMe;
