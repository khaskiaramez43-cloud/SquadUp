import { useState } from "react";

export default function ConfirmationModal({
  title,
  message,
  confirmText = "Confirm",
  onConfirm,
  onClose
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleConfirm() {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await onConfirm();

    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="confirmation-overlay"
      onClick={isSubmitting ? undefined : onClose}
    >
      <div
        className="confirmation-modal"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
      >
        <h2 id="confirmation-title">{title}</h2>

        <p>{message}</p>

        {errorMessage && (
          <div className="group-form-error" role="alert">
            {errorMessage}
          </div>
        )}

        <div className="confirmation-actions">
          <button
            type="button"
            className="confirmation-cancel-btn"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirmation-confirm-btn"
            onClick={handleConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}