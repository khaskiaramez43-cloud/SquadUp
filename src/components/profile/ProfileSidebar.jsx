import { useTranslation } from "react-i18next";
import {
  LayoutGrid,
  CalendarDays,
  Users,
  Trophy,
  Settings,
} from "lucide-react";

function ProfileSidebar({ activeTab, setActiveTab }) {
  const { t } = useTranslation();
  const tabs = [
    {
      id: "overview",
      label: t("profile.overview"),
      icon: LayoutGrid,
    },
    {
      id: "activities",
      label: t("profile.activities"),
      icon: CalendarDays,
    },
    {
      id: "groups",
      label: t("profile.groups"),
      icon: Users,
    },
    {
      id: "achievements",
      label: t("profile.achievements"),
      icon: Trophy,
    },
    {
      id: "settings",
      label: t("profile.settings"),
      icon: Settings,
    },
  ];

  return (
    <aside className="profile-sidebar">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`profile-sidebar-button ${
            activeTab === id ? "active" : ""
          }`}
          onClick={() => setActiveTab(id)}
        >
          <Icon size={22} />
          <span>{label}</span>
        </button>
      ))}
    </aside>
  );
}

export default ProfileSidebar;
