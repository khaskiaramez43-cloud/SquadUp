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
            aria-label="Close"
          >
            <X size={21} />
          </button>

          <div className="squad-create-brand">
            <Users size={16} />
            SQUADUP COMMUNITY
          </div>

          <h2 id="squad-create-title">
            Create your squad.
          </h2>

          <p>
            Great experiences start with great people.
          </p>

          <div className="squad-create-hero-tag">
            {hobby || "Your next adventure"}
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
              <Users size={17} />
              Group name
            </label>

            <input
              id="squad-name"
              type="text"
              placeholder="e.g. Weekend Football"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="squad-create-field">
            <label htmlFor="squad-description">
              <AlignLeft size={17} />
              About your group
              <span>Optional</span>
            </label>

            <textarea
              id="squad-description"
              placeholder="Tell people what brings your squad together..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* VISUAL HOBBY SELECTOR */}

          <div className="squad-create-field">

            <div className="squad-hobby-heading">
              <LayoutGrid size={17} />
              Choose your passion
            </div>

            <p className="squad-hobby-hint">
              Select the hobby that defines your group.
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
                    {item}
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
              <span>YOUR HOBBY</span>
              <strong>
                {hobby || "Not selected"}
              </strong>
            </div>

            <div className="squad-create-actions">

              <button
                type="button"
                className="squad-create-cancel"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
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
                  ? "Creating..."
                  : "Create Squad"}
              </button>

            </div>
          </footer>

        </form>
      </div>
    </div>
  );
}