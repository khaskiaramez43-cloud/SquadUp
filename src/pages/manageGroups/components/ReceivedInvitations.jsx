import { useState, useEffect, useRef } from "react";
import { Mail, Check, X, Inbox, LoaderCircle } from "lucide-react";

import { supabase } from "../../../lib/supabase";

export default function ReceivedInvitations({
  currentUserId,
  onInvitationResponded,
}) {
  const [invitations, setInvitations] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [respondingId, setRespondingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const panelRef = useRef(null);

  async function loadInvitations() {
    if (!currentUserId) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      const { data, error } = await supabase
        .from("group_invitations")
        .select(
          `
          id,
          group_id,
          status,
          sender:profiles!group_invitations_invited_by_fkey (
            username
          )
        `,
        )
        .eq("invited_user_id", currentUserId)
        .eq("status", "pending");

      if (error) throw error;

      const invitationsWithNames = await Promise.all(
        (data ?? []).map(async (invitation) => {
          const { data: groupName } = await supabase.rpc(
            "get_invited_group_name",
            {
              target_group_id: invitation.group_id,
            },
          );

          return {
            ...invitation,
            groupName: groupName || "Group invitation",
          };
        }),
      );

      setInvitations(invitationsWithNames);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function respondToInvitation(invitationId, response) {
    if (respondingId) return;

    setRespondingId(invitationId);
    setErrorMessage("");

    try {
      const { error } = await supabase.rpc("respond_to_invitation", {
        invitation_id: invitationId,
        response,
      });

      if (error) throw error;

      await loadInvitations();
      await onInvitationResponded();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setRespondingId(null);
    }
  }

  useEffect(() => {
    setInvitations([]);
    loadInvitations();
  }, [currentUserId]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="su-invitation-wrapper" ref={panelRef}>
      {/* INVITATION ICON */}

      <button
        type="button"
        className={`su-invitation-trigger ${isOpen ? "active" : ""}`}
        aria-label={`Invitations: ${invitations.length} pending`}
        aria-expanded={isOpen}
        title="Invitations"
        onClick={() => {
          if (!isOpen) loadInvitations();
          setIsOpen(!isOpen);
        }}
      >
        <Mail size={23} />

        {invitations.length > 0 && (
          <span className="su-invitation-badge">{invitations.length}</span>
        )}
      </button>

      {/* FLOATING PANEL */}

      {isOpen && (
        <section className="su-invitation-dropdown">
          <div className="su-invitation-dropdown-header">
            <div>
              <h2>Invitations</h2>
              <p>{invitations.length} pending invitations</p>
            </div>

            <button
              type="button"
              aria-label="Close invitations"
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {errorMessage && (
            <p className="su-invitation-error" role="alert">
              {errorMessage}
            </p>
          )}

          {isLoading ? (
            <div className="su-invitation-dropdown-empty">
              <LoaderCircle size={28} className="su-groups-spinner" />
              <p>Loading invitations...</p>
            </div>
          ) : invitations.length === 0 && !errorMessage ? (
            <div className="su-invitation-dropdown-empty">
              <Inbox size={38} />
              <h3>You're all caught up</h3>
              <p>No pending invitations.</p>
            </div>
          ) : (
            invitations.map((invitation) => (
              <div className="su-invitation-dropdown-card" key={invitation.id}>
                <div className="su-invitation-person">
                  <div className="su-invitation-avatar">
                    {invitation.sender?.username?.charAt(0).toUpperCase() ||
                      "?"}
                  </div>

                  <div className="su-invitation-info">
                    <h3>{invitation.groupName}</h3>
                    <p>
                      Invited by {invitation.sender?.username || "a member"}
                    </p>
                  </div>
                </div>

                <div className="su-invitation-actions">
                  <button
                    type="button"
                    className="su-invitation-accept"
                    disabled={!!respondingId}
                    onClick={() =>
                      respondToInvitation(invitation.id, "accepted")
                    }
                  >
                    <Check size={16} />
                    Accept
                  </button>

                  <button
                    type="button"
                    className="su-invitation-decline"
                    disabled={!!respondingId}
                    onClick={() =>
                      respondToInvitation(invitation.id, "declined")
                    }
                  >
                    <X size={16} />
                    Decline
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}
