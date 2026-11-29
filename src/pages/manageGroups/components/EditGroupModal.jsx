
import { useState } from "react";
import hobbyImages from "../../../data/hobbyImages";

export default function EditGroupModal({
  group,
  onClose,
  onSave
}) {
  const [name, setName] = useState(group.name);
  const [description, setDescription] = useState(
    group.description || ""
  );
  const [hobby, setHobby] = useState(group.hobby || "");
  const [isSubmitting, setIsSubmitting] = useState(false);



  async function handleSubmit(e) {
  e.preventDefault();

  if (!name.trim() || !hobby || isSubmitting) return;

  setIsSubmitting(true);

  try {
    await onSave({
      name: name.trim(),
      description: description.trim(),
      hobby: hobby
    });
  } finally {
    setIsSubmitting(false);
  }
}
const hobbies = Object.keys(hobbyImages);

  return (
    <div
        className="edit-group-overlay"
        onClick={isSubmitting ? undefined : onClose}
      >
      <div
        className="edit-group-modal"
        onClick={e => e.stopPropagation()}
      >
        <h2>Edit Group</h2>

        <form onSubmit={handleSubmit}>
          <label>Group Name</label>

          <input
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <label>Description</label>

          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <label>Group Hobby</label>

          <select
            value={hobby}
            onChange={(e) => setHobby(e.target.value)}
            required
          >
            <option value="">Select a hobby</option>

            {hobbies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="edit-group-actions">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
        </form>
      </div>
    </div>
  );
}
