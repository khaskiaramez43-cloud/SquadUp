import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import {
  Users,
  X,
  Plus,
  AlignLeft,
  LayoutGrid,
  Check,
  ArrowRight,
  LoaderCircle
} from "lucide-react";

import hobbyImages from "../../../data/hobbyImages";
import "../../../styles/createGroupModal.css";
const hobbies = [
  "Football",
  "Baseball",
  "Reading",
  "Tennis",
  "Music",
  "Art",
  "Hiking",
  "Gaming",
  "Photography",
  "Chess"
];

export default function CreateGroupModal({
  onClose,
  onCreate,
  errorMessage
}) {
  const { t, i18n } = useTranslation();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [hobby, setHobby] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !hobby || isSubmitting) return;

    setIsSubmitting(true);

    try {
      await onCreate({
        id: crypto.randomUUID(),
        name: name.trim(),
        description: description.trim(),
        hobby,
        members: [],
        events: []
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="squad-create-overlay"
      onClick={isSubmitting ? undefined : onClose}
    >
      <div
        className="squad-create-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="squad-create-title"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HERO HEADER */}

        <header
          className="squad-create-hero"
          style={{
            backgroundImage: hobbyImages[hobby]
              ? `linear-gradient(
                  90deg,
                  rgba(19, 12, 45, 0.96),
                  rgba(19, 12, 45, 0.35)
                ), url("${hobbyImages[hobby]}")`
              : undefined
          }}
        >
          <button
            type="button"
            className="squad-create-close"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label={t("ui.close")}
          >
            <X size={21} />
          </button>

          <div className="squad-create-brand">
            <Users size={16} />{t("ui.squadup_community")}
          </div>

          <h2 id="squad-create-title">{t("ui.create_your_squad")}
          </h2>

          <p>{t("ui.great_experiences_start_with_great_people")}
          </p>

          <div className="squad-create-hero-tag">
            {hobby ? t("ui." + hobby.toLowerCase(), { defaultValue: hobby }) : t("ui.your_next_adventure")}
            <ArrowRight size={14} />
          </div>
        </header>

        {/* FORM */}

        <form
          className="squad-create-form"
          onSubmit={handleSubmit}
        >

          <div className="squad-create-field">
            <label htmlFor="squad-name">
              <Users size={17} />{t("ui.group_name_")}
            </label>

            <input
              id="squad-name"
              type="text"
              placeholder={t("ui.e_g_weekend_football")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="squad-create-field">
            <label htmlFor="squad-description">
              <AlignLeft size={17} />{t("ui.about_your_group")}
              <span>{t("ui.optional")}</span>
            </label>

            <textarea
              id="squad-description"
              placeholder={t("ui.tell_people_what_brings_your_squad_together")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* VISUAL HOBBY SELECTOR */}

          <div className="squad-create-field">

            <div className="squad-hobby-heading">
              <LayoutGrid size={17} />{t("ui.choose_your_passion")}
            </div>

            <p className="squad-hobby-hint">{t("ui.select_the_hobby_that_defines_your_group")}
            </p>

            <div className="squad-hobby-grid">

              {hobbies.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={isSubmitting}
                  aria-pressed={hobby === item}
                  className={`squad-hobby-option ${
                    hobby === item ? "is-selected" : ""
                  }`}
                  style={{
                    backgroundImage: hobbyImages[item]
                      ? `url("${hobbyImages[item]}")`
                      : undefined
                  }}
                  onClick={() => setHobby(item)}
                >

                  {hobby === item && (
                    <span className="squad-hobby-check">
                      <Check size={14} />
                    </span>
                  )}

                  <span className="squad-hobby-name">
                    {t("ui." + item.toLowerCase().replace(/[^a-z0-9]+/g, "_"), { defaultValue: item })}
                  </span>

                </button>
              ))}

            </div>
          </div>

          {/* ERROR MESSAGE */}

          {errorMessage && (
            <div className="squad-create-error" role="alert">
              {errorMessage}
            </div>
          )}

          {/* FOOTER */}

          <footer className="squad-create-footer">

            <div className="squad-create-selection">
              <span>{t("ui.your_hobby")}</span>
              <strong>
                {hobby ? t("ui." + hobby.toLowerCase(), { defaultValue: hobby }) : t("ui.not_selected")}
              </strong>
            </div>

            <div className="squad-create-actions">

              <button
                type="button"
                className="squad-create-cancel"
                onClick={onClose}
                disabled={isSubmitting}
              >{t("ui.cancel")}
              </button>

              <button
                type="submit"
                className="squad-create-submit"
                disabled={
                  isSubmitting ||
                  !name.trim() ||
                  !hobby
                }
              >
                {isSubmitting ? (
                  <LoaderCircle
                    size={19}
                    className="squad-create-spinner"
                  />
                ) : (
                  <Plus size={20} />
                )}

                {isSubmitting
                  ? t("ui.creating")
                  : t("ui.create_squad")}
              </button>

            </div>
          </footer>

        </form>
      </div>
    </div>
  );
}