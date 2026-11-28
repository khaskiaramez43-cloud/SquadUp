import { useTranslation } from "react-i18next";
import {
  User,
  Camera,
  Pencil,
  Users,
  CalendarDays,
  Trophy,
  Plus,
  Heart,
} from "lucide-react";

function ProfileHeader({
  profile,
  handleUpload,
  handleEdit,
  uploading,
  editing,
  saving,
}) {
  const { t } = useTranslation();
  return (
    <section className="profile-header">
      <div className="profile-avatar-container">
        {profile.avatar_url ? (
          <img
            src={profile.avatar_url}
            alt={t("profile.avatar")}
            className="profile-avatar"
          />
        ) : (
          <div className="profile-avatar-placeholder">
            <User size={70} />
          </div>
        )}

        <label className="profile-camera-button">
          <Camera size={22} />

          <input
            type="file"
            aria-label={t("profile.uploadAvatar")}
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            disabled={uploading || editing || saving}
            hidden
          />
        </label>

        {uploading && <small>{t("profile.uploading")}</small>}
      </div>

      <div className="profile-info">
        <h1>{profile.full_name || profile.username}</h1>

        <p className="profile-username" dir="ltr" style={{ textAlign: "inherit" }}>@{profile.username}</p>

        <p className="profile-bio">
          {profile.bio || t("profile.addBio")}
        </p>

        <div className="profile-interests">
          {profile.interests?.map((interest, index) => (
            <span className="profile-interest" key={index}>
              <Heart size={15} />
              {interest}
            </span>
          ))}

          <button
            className="profile-add-interest"
            onClick={handleEdit}
            disabled={uploading || editing || saving}
          >
            <Plus size={16} />
            {t("profile.addInterest")}
          </button>
        </div>
      </div>

      <div className="profile-actions">
        <div className="profile-stats">
          <div className="profile-stat">
            <CalendarDays size={28} />
            <strong>0</strong>
            <span>{t("profile.activityCount")}</span>
          </div>

          <div className="profile-stat">
            <Users size={28} />
            <strong>0</strong>
            <span>{t("profile.groupCount")}</span>
          </div>

          <div className="profile-stat">
            <Trophy size={28} />
            <strong>0</strong>
            <span>{t("profile.points")}</span>
          </div>
        </div>

        <button
          className="profile-edit-button"
          onClick={handleEdit}
          disabled={uploading || editing || saving}
        >
          <Pencil size={19} />
{t("profile.edit")}
        </button>
      </div>
    </section>
  );
}

export default ProfileHeader;
