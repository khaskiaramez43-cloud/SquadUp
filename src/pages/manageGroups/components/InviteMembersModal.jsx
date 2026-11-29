import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";

export default function InviteMembersModal({ group, onClose, onInvite }) {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [invitingUserId, setInvitingUserId] = useState(null);
  const [inviteError, setInviteError] = useState("");

  async function loadUsers() {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, username")
      .order("username");

    if (error) {
      console.error("Loading users failed:", error.message);
      return;
    }

    setUsers(data);
  }

  async function loadInvitations() {
    const { data, error } = await supabase
      .from("group_invitations")
      .select("invited_user_id, status")
      .eq("group_id", group.id);

    if (error) {
      console.error("Loading invitations failed:", error.message);
      return;
    }

    setInvitations(data);
  }

  useEffect(() => {
    loadUsers();
    loadInvitations();
  }, [group.id]);

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase()),
  );

  async function handleInvite(user) {
    if (invitingUserId !== null) return;

    setInviteError("");
    setInvitingUserId(user.id);

    try {
      await onInvite(user);
      await loadInvitations();
    } catch (error) {
      console.error("Sending invitation failed:", error.message);

      setInviteError(
        error.message || "Failed to send invitation. Please try again.",
      );
    } finally {
      setInvitingUserId(null);
    }
  }

  return (
    <div className="invite-overlay" onClick={onClose}>
      <div className="invite-modal" onClick={(e) => e.stopPropagation()}>
        <div className="invite-header">
          <h2>Invite Members</h2>
          <button onClick={onClose}>×</button>
        </div>

        <input
          className="invite-search"
          type="text"
          placeholder="Search by username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {inviteError && (
          <p className="group-form-error" role="alert">
            {inviteError}
          </p>
        )}

        <div className="invite-users-list">
          {filteredUsers.map((user) => {
            const isMember = group.members.some(
              (member) => member.id === user.id,
            );

            const invitation = invitations.find(
              (item) => item.invited_user_id === user.id,
            );

            const isPending = invitation?.status === "pending";
            const isDeclined = invitation?.status === "declined";

            return (
              <div className="invite-user" key={user.id}>
                <div className="invite-avatar">
                  {user.username[0].toUpperCase()}
                </div>

                <span>{user.username}</span>

                <button
                  className="invite-btn"
                  disabled={isMember || isInvited || invitingUserId !== null}
                  onClick={() => handleInvite(user)}
                >
                  {isMember
                    ? "Member"
                    : isPending
                      ? "Pending"
                      : isDeclined
                        ? "Declined"
                        : invitation
                          ? "Invited"
                          : "+ Invite"}
                </button>
              </div>
            );
          })}

          {filteredUsers.length === 0 && <p>No users found.</p>}
        </div>
      </div>
    </div>
  );
}
