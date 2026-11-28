import { useTranslation } from "react-i18next";
import { X, Pencil, Save } from "lucide-react";

function EditProfile({
  form,
  handleChange,
  handleUpdate,
  setEditing,
  saving,
  error,
}) {
  const { t } = useTranslation();
  const fields = [
    { name: "username", label: t("auth.username"), required: true },
    { name: "full_name", label: t("profile.fullName") },
    { name: "location", label: t("profile.location") },
    { name: "occupation", label: t("profile.occupation") },
    { name: "education", label: t("profile.education") },
    { name: "website", label: t("profile.website") },
  ];

  return (
    <div
      className="profile-modal-overlay"
      onClick={() => !saving && setEditing(false)}
    >
      <section
        className="profile-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-profile-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="profile-modal-heading">
          <h2 id="edit-profile-title">
            <Pencil size={23} />
{t("profile.edit")}
          </h2>

          <button
            className="profile-modal-close"
            onClick={() => setEditing(false)}
            disabled={saving}
            aria-label={t("common.close")}
          >
            <X size={25} />
          </button>
        </div>

        <form className="profile-edit-form" onSubmit={handleUpdate}>
          <div className="profile-form-grid">
            {fields.map((field) => (
              <div className="profile-form-field" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>

                <input
                  id={field.name}
                  name={field.name}
                  value={form[field.name] ?? ""}
                  onChange={handleChange}
                  required={field.required}
                  disabled={saving}
                />
              </div>
            ))}
          </div>

          <div className="profile-form-field">
            <label htmlFor="bio">{t("profile.bio")}</label>

            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              placeholder={t("profile.bioPlaceholder")}
              rows={4}
              disabled={saving}
            />
          </div>

          <div className="profile-form-field">
            <label htmlFor="interests">{t("profile.interests")}</label>

            <input
              id="interests"
              name="interests"
              value={form.interests}
              onChange={handleChange}
              placeholder={t("profile.interestsPlaceholder")}
              disabled={saving}
            />

            <small>{t("profile.separateInterests")}</small>
          </div>

          {error && <p className="profile-form-error">{t(error)}</p>}

          <div className="profile-modal-actions">
            <button
              type="button"
              className="profile-cancel-button"
              onClick={() => setEditing(false)}
              disabled={saving}
            >
{t("profile.cancel")}
            </button>

            <button
              type="submit"
              className="profile-save-button"
              disabled={saving}
            >
              <Save size={18} />
              {saving ? t("profile.saving") : t("profile.save")}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default EditProfile;
