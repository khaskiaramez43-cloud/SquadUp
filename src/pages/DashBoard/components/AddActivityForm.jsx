import { Plus, X, Users } from "lucide-react";

export default function AddActivityForm({
  selectedHobby,
  activityName,
  setActivityName,
  maxParticipants,
  setMaxParticipants,
  onCreate,
  onCancel
}) {
  return (
    <form
      className="addActivityForm"
      onSubmit={e => {
        e.preventDefault();
        onCreate();
      }}
    >
      <h3>Create {selectedHobby} Activity</h3>

      <label htmlFor="activityName">
        Activity Name
      </label>

      <input
        id="activityName"
        type="text"
        placeholder="Enter activity name"
        value={activityName}
        onChange={e => setActivityName(e.target.value)}
        required
      />

      <label htmlFor="maxParticipants">
        <Users size={16} />
        Maximum Participants
      </label>

      <input
        id="maxParticipants"
        type="number"
        min="1"
        step="1"
        value={maxParticipants}
        onChange={e => setMaxParticipants(e.target.value)}
        required
      />

      <button
        type="submit"
        disabled={
          !activityName.trim() ||
          Number(maxParticipants) < 1
        }
      >
        <Plus size={18} />
        Create Activity
      </button>

      <button
        type="button"
        onClick={onCancel}
      >
        <X size={18} />
        Cancel
      </button>
    </form>
  );
}