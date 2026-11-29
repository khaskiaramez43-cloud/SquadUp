import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import ProfileHeader from "../components/profile/ProfileHeader";
import AboutMe from "../components/profile/AboutMe";
import ProfileSidebar from "../components/profile/ProfileSidebar";
import JoinedActivities from "../components/profile/JoinedActivities";
import Achievements from "../components/profile/Achievements";
import MyGroups from "../components/profile/MyGroups";
import EditProfile from "../components/profile/EditProfile";
import "../styles/Profile.css";

function Profile() {
  const { t } = useTranslation();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({});
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    async function getProfile() {
      try {
        const { data: sessionData, error: authError } =
          await supabase.auth.getSession();

        if (authError) throw authError;

        const user = sessionData.session?.user;

        if (!user) throw new Error("profile.userNotFound");

        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) throw error;

        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getProfile();
  }, []);

  function handleEdit() {
    setForm({
      username: profile.username ?? "",
      full_name: profile.full_name ?? "",
      bio: profile.bio ?? "",
      location: profile.location ?? "",
      occupation: profile.occupation ?? "",
      education: profile.education ?? "",
      website: profile.website ?? "",
      interests: (profile.interests ?? []).join(", "),
    });

    setError("");
    setSuccess("");
    setEditing(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleUpdate(e) {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const { data, error } = await supabase
        .from("profiles")
        .update({
          ...form,
          interests: form.interests
            .split(/[,،]/)
            .map((interest) => interest.trim())
            .filter(Boolean),
        })
        .eq("id", profile.id)
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      setEditing(false);
      setSuccess("profile.updated");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpload(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("profile.invalidImage");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("profile.imageTooLarge");
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      const filePath = `${profile.id}/avatar`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, {
          upsert: true,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      const avatarUrl = `${urlData.publicUrl}?v=${Date.now()}`;

      const { data, error: updateError } = await supabase
        .from("profiles")
        .update({
          avatar_url: avatarUrl,
        })
        .eq("id", profile.id)
        .select()
        .single();

      if (updateError) throw updateError;

      setProfile(data);
      setSuccess("profile.imageUpdated");
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="profile-spinner"></div>
        <p>{t("common.loading")}</p>
      </div>
    );
  }

  if (!profile) {
    return <p>{error ? t(error) : t("profile.notFound")}</p>;
  }

  return (
    <div className="profile-page">
      <div className="profile-language">
        <LanguageSwitcher />
      </div>
      <ProfileHeader
        profile={profile}
        handleUpload={handleUpload}
        handleEdit={handleEdit}
        uploading={uploading}
        editing={editing}
        saving={saving}
      />

      {error && !editing && <p style={{ color: "#fca5a5" }}>{t(error)}</p>}

      {success && <p style={{ color: "#86efac" }}>{t(success)}</p>}

      <div className="profile-layout">
        <ProfileSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="profile-content">
          {activeTab === "overview" && (
            <div className="profile-overview-grid">
              <JoinedActivities onViewAll={() => setActiveTab("activities")} />

              <Achievements
                points={0}
                onViewAll={() => setActiveTab("achievements")}
              />

              <AboutMe profile={profile} handleEdit={handleEdit} />

              <MyGroups onViewAll={() => setActiveTab("groups")} />
            </div>
          )}

          {activeTab === "activities" && (
            <JoinedActivities onViewAll={() => setActiveTab("activities")} />
          )}

          {activeTab === "groups" && (
            <MyGroups onViewAll={() => setActiveTab("groups")} />
          )}

          {activeTab === "achievements" && (
            <Achievements
              points={0}
              onViewAll={() => setActiveTab("achievements")}
            />
          )}

          {activeTab === "settings" && (
            <section className="profile-card">
              <h2>{t("profile.settings")}</h2>

              <button
                className="profile-edit-button"
                onClick={handleEdit}
                disabled={uploading || saving}
              >
                {t("profile.edit")}
              </button>
            </section>
          )}
        </main>
      </div>

      {editing && (
        <EditProfile
          form={form}
          handleChange={handleChange}
          handleUpdate={handleUpdate}
          setEditing={setEditing}
          saving={saving}
          error={error}
        />
      )}
    </div>
  );
}

export default Profile;
