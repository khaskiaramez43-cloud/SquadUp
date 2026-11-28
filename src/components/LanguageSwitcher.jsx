import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.resolvedLanguage === "ar";

  function handleLanguageChange() {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  }

  return (
    <button
      type="button"
      className="language-switcher"
      onClick={handleLanguageChange}
      aria-label={t("common.language")}
    >
      <Globe size={19} />

      <span>{isArabic ? "English" : "العربية"}</span>
    </button>
  );
}

export default LanguageSwitcher;
