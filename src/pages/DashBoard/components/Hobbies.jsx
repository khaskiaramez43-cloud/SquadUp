import { useTranslation } from "react-i18next";

import {
  Volleyball,
  CircleDot,
  BookOpen,
  Disc3,
  Music2,
  Palette,
  Mountain,
  Gamepad2,
  Camera,
  Crown
} from "lucide-react";

export default function Hobbies({ selectedHobby, onSelect }) {
  const { t, i18n } = useTranslation();
  const hobbies = [
    { name: "Football", Icon: Volleyball },
    { name: "Baseball", Icon: CircleDot },
    { name: "Reading", Icon: BookOpen },
    { name: "Tennis", Icon: Disc3 },
    { name: "Music", Icon: Music2 },
    { name: "Art", Icon: Palette },
    { name: "Hiking", Icon: Mountain },
    { name: "Gaming", Icon: Gamepad2 },
    { name: "Photography", Icon: Camera },
    { name: "Chess", Icon: Crown }
  ];

  return (
    <section className="hobbies">
      {hobbies.map(({ name, Icon }) => (
        <button
          key={name}
          className={selectedHobby === name ? "selected" : ""}
          onClick={() =>
            onSelect(selectedHobby === name ? null : name)
          }
        >
          <Icon size={32} />
          {t("ui." + name.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: name })}
        </button>
      ))}
    </section>
  );
}
