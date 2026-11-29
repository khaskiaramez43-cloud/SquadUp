import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";

export default function InviteMembersModal({ group, onClose, onInvite }) {
  const { t, i18n } = useTranslation();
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
        error.message || t("ui.failed_to_send_invitation_please_try_again"),
      );
    } finally {
      setInvitingUserId(null);
    }
  }

  return (
    <div className="invite-overlay" onClick={onClose}>
      <div className="invite-modal" onClick={(e) => e.stopPropagation()}>
        <div className="invite-header">
          <h2>{t("ui.invite_members")}</h2>
          <button onClick={onClose}>×</button>
        </div>

        <input
          className="invite-search"
          type="text"
          placeholder={t("ui.search_by_username")}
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
                    ? t("ui.member")
                    : isPending
                      ? t("ui.pending")
                      : isDeclined
                        ? t("ui.declined")
                        : invitation
                          ? t("ui.invited")
                          : t("ui.invite")}
                </button>
              </div>
            );
          })}

          {filteredUsers.length === 0 && <p>{t("ui.no_users_found")}</p>}
        </div>
      </div>
    </div>
  );
}
