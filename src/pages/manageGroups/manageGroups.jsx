import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

import CreateGroupModal from "./components/createGroupModal";
import GroupDetails from "./components/groupDetails";
import InviteMembersModal from "./components/InviteMembersModal";
import CreateEventModal from "./components/createEventModal";
import ReceivedInvitations from "./components/ReceivedInvitations";
import EditGroupModal from "./components/EditGroupModal";
import CancelEventModal from "./components/CancelEventModal";
import GroupFilters from "./components/GroupFilters";
import ConfirmationModal from "./components/ConfirmationModal";

import hobbyImages from "../../data/hobbyImages";

import {
  Users,
  CalendarDays,
  Plus,
  ArrowUpRight,
  Layers,
  Search,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import "../../styles/manageGroups.css";
import "../../styles/manageGroupsDemo.css";
import "../../styles/manageGroupsPremium.css";

export default function ManageGroups() {
  const { t, i18n } = useTranslation();
  const [groups, setGroups] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [cancellingEvent, setCancellingEvent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHobby, setSelectedHobby] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [groupFormError, setGroupFormError] = useState("");
  const [eventFormError, setEventFormError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);

  // =========================================
  // LOAD GROUPS
  // =========================================

  async function loadGroups() {
    setIsLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("groups")
      .select(
        `
        *,
        members:group_members (
          user_id,
          role,
          profiles (
            username
          )
        ),
        events:group_events (
          *,
          participants:event_responses (
            user_id,
            status,
            profiles (
              username
            )
          )
        )
      `,
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Loading groups failed:", error.message);

      setErrorMessage(t("ui.failed_to_load_groups_please_try_again"));

      setIsLoading(false);
      return;
    }

    setGroups(
      (data ?? []).map((group) => ({
        ...group,

        members: group.members.map((member) => ({
          id: member.user_id,
          username: member.profiles?.username,
          role: member.role,
        })),

        events: group.events.map((event) => ({
          ...event,

          participants: event.participants.map((member) => ({
            id: member.user_id,
            username: member.profiles?.username,
            status: member.status,
          })),
        })),
      })),
    );

    setIsLoading(false);
  }

  // =========================================
  // AUTHENTICATION
  // =========================================

  useEffect(() => {
    async function initialize() {
      let {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setErrorMessage(t("ui.authentication_required"));
        setIsLoading(false);
        return;
      }

      console.log("Current user ID:", user.id);

      setCurrentUserId(user.id);

      await loadGroups();
    }

    initialize();
  }, []);

  // =========================================
  // CREATE GROUP
  // =========================================

  async function createGroup(newGroup) {
    setGroupFormError("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(t("ui.user_is_not_authenticated"));
      }

      const { error } = await supabase.from("groups").insert({
        name: newGroup.name,
        description: newGroup.description,
        hobby: newGroup.hobby,
        created_by: user.id,
      });

      if (error) throw error;

      await loadGroups();

      setShowCreateModal(false);
    } catch (error) {
      console.error("Creating group failed:", error.message);

      setGroupFormError(t("ui.failed_to_create_group_please_try_again"));
    }
  }

  // =========================================
  // INVITE MEMBER
  // =========================================

  async function inviteMember(invitedUser) {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error(t("ui.user_is_not_authenticated"));
    }

    const { error } = await supabase.from("group_invitations").insert({
      group_id: selectedGroupId,
      invited_by: user.id,
      invited_user_id: invitedUser.id,
      status: "pending",
    });

    if (error) {
      if (error.code === "23505") {
        throw new Error(t("ui.this_user_has_already_been_invited"));
      }

      throw new Error(error.message);
    }
  }

  // =========================================
  // GENERATE RECURRING EVENT DATES
  // =========================================

  function generateEventDates(startDate, repeatUntil, recurrenceType) {
    if (recurrenceType === "none") {
      return [startDate];
    }

    const dates = [];

    const start = new Date(startDate + "T00:00:00Z");

    const end = new Date(repeatUntil + "T00:00:00Z");

    const current = new Date(start);
    const originalDay = start.getUTCDate();

    while (current <= end) {
      dates.push(current.toISOString().slice(0, 10));

      if (recurrenceType === "daily") {
        current.setUTCDate(current.getUTCDate() + 1);
      } else if (recurrenceType === "weekly") {
        current.setUTCDate(current.getUTCDate() + 7);
      } else if (recurrenceType === "monthly") {
        current.setUTCDate(1);

        current.setUTCMonth(current.getUTCMonth() + 1);

        const lastDay = new Date(
          Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + 1, 0),
        ).getUTCDate();

        current.setUTCDate(Math.min(originalDay, lastDay));
      } else {
        throw new Error(t("ui.invalid_recurrence_type"));
      }

      if (dates.length > 365) {
        throw new Error(t("ui.too_many_recurring_events"));
      }
    }

    return dates;
  }

  // =========================================
  // CREATE EVENT
  // =========================================

  async function createEvent(event) {
    setEventFormError("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(t("ui.user_is_not_authenticated"));
      }

      const recurrenceType = event.recurrenceType || "none";

      if (
        recurrenceType !== "none" &&
        (!event.repeatUntil || event.repeatUntil < event.date)
      ) {
        throw new Error(t("ui.please_select_a_valid_repeat_end_date"));
      }

      const dates = generateEventDates(
        event.date,
        event.repeatUntil,
        recurrenceType,
      );

      const recurrenceId =
        recurrenceType === "none" ? null : crypto.randomUUID();

      const eventsToInsert = dates.map((date) => ({
        group_id: selectedGroupId,
        name: event.name,
        description: event.description,
        date,
        time: event.time,
        location: event.location,
        created_by: user.id,
        recurrence_id: recurrenceId,
        recurrence_type: recurrenceType,
      }));

      const { error } = await supabase
        .from("group_events")
        .insert(eventsToInsert);

      if (error) throw error;

      setShowEventModal(false);

      await loadGroups();
    } catch (error) {
      console.error("Creating event failed:", error.message);

      setEventFormError(
        error.message || t("ui.failed_to_create_event_please_try_again"),
      );
    }
  }

  // =========================================
  // UPDATE EVENT PARTICIPATION
  // =========================================

  async function updateEventResponse(eventId, memberId, status) {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error(t("ui.user_is_not_authenticated"));
    }

    if (user.id !== memberId) {
      throw new Error(t("ui.you_can_only_update_your_own_response"));
    }

    const { error } = await supabase
      .from("event_responses")
      .update({ status })
      .eq("event_id", eventId)
      .eq("user_id", user.id)
      .select("status")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    await loadGroups();
  }

  // =========================================
  // EDIT GROUP
  // =========================================

  async function editGroup(updatedGroup) {
    setGroupFormError("");

    try {
      const { error } = await supabase
        .from("groups")
        .update({
          name: updatedGroup.name,
          description: updatedGroup.description,
          hobby: updatedGroup.hobby,
        })
        .eq("id", selectedGroupId)
        .select("id")
        .single();

      if (error) throw error;

      await loadGroups();

      setShowEditModal(false);
    } catch (error) {
      console.error("Editing group failed:", error.message);

      setGroupFormError(t("ui.failed_to_edit_group_please_try_again"));
    }
  }

  // =========================================
  // DELETE GROUP
  // =========================================

  async function deleteGroup() {
    const { error } = await supabase
      .from("groups")
      .delete()
      .eq("id", selectedGroupId)
      .select("id")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    setConfirmation(null);
    setSelectedGroupId(null);

    await loadGroups();
  }

  function openDeleteConfirmation() {
    setConfirmation({
      title: t("ui.delete_group_"),

      message: t("ui.delete_confirmation", { name: selectedGroup.name }),

      confirmText: t("ui.delete_group"),
      onConfirm: deleteGroup,
    });
  }

  // =========================================
  // LEAVE GROUP
  // =========================================

  async function leaveGroup() {
    const { error } = await supabase.rpc("leave_group", {
      target_group_id: selectedGroupId,
    });

    if (error) {
      throw new Error(error.message);
    }

    setConfirmation(null);
    setSelectedGroupId(null);

    await loadGroups();
  }

  function openLeaveConfirmation() {
    setConfirmation({
      title: t("ui.leave_group_"),

      message: t("ui.leave_confirmation", { name: selectedGroup.name }),

      confirmText: t("ui.leave_group"),
      onConfirm: leaveGroup,
    });
  }

  // =========================================
  // EDIT EVENT
  // =========================================

  async function editEvent(updatedEvent) {
    setEventFormError("");

    try {
      const updateData = {
        name: updatedEvent.name,
        description: updatedEvent.description,
        time: updatedEvent.time,
        location: updatedEvent.location,
      };

      const isSeries =
        updatedEvent.editScope === "series" && editingEvent.recurrence_id;

      let query = supabase
        .from("group_events")
        .update(
          isSeries
            ? updateData
            : {
                ...updateData,
                date: updatedEvent.date,
              },
        )
        .eq("group_id", selectedGroupId)
        .eq("status", "active");

      if (isSeries) {
        const today = new Date();

        const localDate = [
          today.getFullYear(),

          String(today.getMonth() + 1).padStart(2, "0"),

          String(today.getDate()).padStart(2, "0"),
        ].join("-");

        query = query
          .eq("recurrence_id", editingEvent.recurrence_id)
          .gte("date", localDate);
      } else {
        query = query.eq("id", editingEvent.id);
      }

      const { data, error } = await query.select("id");

      if (error) throw error;

      if (!data?.length) {
        throw new Error(t("ui.no_events_were_updated"));
      }

      setEditingEvent(null);
      setShowEventModal(false);

      await loadGroups();
    } catch (error) {
      console.error("Editing event failed:", error.message);

      setEventFormError(
        error.message || t("ui.failed_to_edit_event_please_try_again"),
      );
    }
  }

  // =========================================
  // CANCEL EVENT
  // =========================================

  async function cancelEvent(event, scope) {
    let query = supabase
      .from("group_events")
      .update({ status: "cancelled" })
      .eq("group_id", selectedGroupId)
      .eq("status", "active");

    if (scope === "series" && event.recurrence_id) {
      const today = new Date();

      const localDate = [
        today.getFullYear(),

        String(today.getMonth() + 1).padStart(2, "0"),

        String(today.getDate()).padStart(2, "0"),
      ].join("-");

      query = query
        .eq("recurrence_id", event.recurrence_id)
        .gte("date", localDate);
    } else {
      query = query.eq("id", event.id);
    }

    const { data, error } = await query.select("id");

    if (error || !data?.length) {
      console.error(
        "Cancelling event failed:",
        error?.message || t("ui.no_events_cancelled"),
      );

      return;
    }

    await loadGroups();

    setCancellingEvent(null);
  }

  // =========================================
  // GROUP DETAILS PAGE
  // =========================================

  if (selectedGroup) {
    return (
      <>
        <GroupDetails
          group={selectedGroup}
          onBack={() => {
            setShowInviteModal(false);
            setShowEventModal(false);
            setSelectedGroupId(null);
            setShowEditModal(false);
            setCancellingEvent(null);
          }}
          onInvite={() => setShowInviteModal(true)}
          onCreateEvent={() => {
            setEditingEvent(null);
            setShowEventModal(true);
          }}
          onResponse={updateEventResponse}
          onEdit={() => setShowEditModal(true)}
          onDelete={openDeleteConfirmation}
          onLeave={openLeaveConfirmation}
          onEditEvent={(event) => {
            setEditingEvent(event);
            setShowEventModal(true);
          }}
          onCancelEvent={(event) => setCancellingEvent(event)}
          currentUserId={currentUserId}
        />

        {showEditModal && (
          <EditGroupModal
            group={selectedGroup}
            onClose={() => {
              setShowEditModal(false);
              setGroupFormError("");
            }}
            onSave={editGroup}
            errorMessage={groupFormError}
          />
        )}

        {showInviteModal && (
          <InviteMembersModal
            group={selectedGroup}
            onClose={() => setShowInviteModal(false)}
            onInvite={inviteMember}
          />
        )}

        {showEventModal && (
          <CreateEventModal
            event={editingEvent}
            errorMessage={eventFormError}
            onClose={() => {
              setShowEventModal(false);
              setEditingEvent(null);
              setEventFormError("");
            }}
            onCreate={editingEvent ? editEvent : createEvent}
          />
        )}

        {cancellingEvent && (
          <CancelEventModal
            event={cancellingEvent}
            onClose={() => setCancellingEvent(null)}
            onCancel={cancelEvent}
          />
        )}

        {confirmation && (
          <ConfirmationModal
            title={confirmation.title}
            message={confirmation.message}
            confirmText={confirmation.confirmText}
            onConfirm={confirmation.onConfirm}
            onClose={() => setConfirmation(null)}
          />
        )}
      </>
    );
  }

  // =========================================
  // FILTER GROUPS
  // =========================================

  const filteredGroups = groups.filter((group) => {
    const matchesSearch = group.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    const matchesHobby =
      selectedHobby === "All" || group.hobby === selectedHobby;

    return matchesSearch && matchesHobby;
  });

  // =========================================
  // STATISTICS
  // =========================================

  const today = new Date();

  const localDate = [
    today.getFullYear(),

    String(today.getMonth() + 1).padStart(2, "0"),

    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  function getUpcomingEvents(group) {
    return group.events.filter(
      (event) => event.status !== "cancelled" && event.date >= localDate,
    );
  }

  const upcomingEvents = groups.reduce(
    (total, group) => total + getUpcomingEvents(group).length,
    0,
  );

  // =========================================
  // COMPACT MANAGE GROUPS PAGE
  // =========================================

  return (
    <div className="su-groups-page">
      {/* COMPACT PAGE HEADER */}

      <header className="su-groups-compact-header">
        <div>
          <h1>{t("ui.manage_your_groups")}</h1>

          <p>{t("ui.find_your_people_make_plans")}</p>
        </div>

        <div className="su-groups-header-actions">
          <ReceivedInvitations
            currentUserId={currentUserId}
            onInvitationResponded={loadGroups}
          />

          <button
            type="button"
            className="su-groups-create"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus size={21} />{t("ui.create_group")}
          </button>
        </div>
      </header>

      {/* COMPACT STATISTICS */}

      <section className="su-groups-stats">
        <div className="su-stat-card">
          <div className="su-stat-icon purple">
            <Layers size={23} />
          </div>

          <div>
            <strong>{groups.length}</strong>
            <p>{t("ui.your_groups_")}</p>
          </div>
        </div>

        <div className="su-stat-card">
          <div className="su-stat-icon pink">
            <CalendarDays size={23} />
          </div>

          <div>
            <strong>{upcomingEvents}</strong>
            <p>{t("ui.upcoming_events")}</p>
          </div>
        </div>
      </section>

      {/* YOUR GROUPS */}

      <section className="su-groups-content">
        <div className="su-groups-section-header">
          <div>
            <h2>{t("ui.your_groups_")}</h2>
          </div>

          <span className="su-groups-count">
            {filteredGroups.length}

            {filteredGroups.length === 1 ? " group" : " groups"}
          </span>
        </div>

        {/* SEARCH AND FILTERS */}

        <GroupFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedHobby={selectedHobby}
          setSelectedHobby={setSelectedHobby}
        />

        {/* LOADING STATE */}

        {isLoading ? (
          <div className="su-groups-empty">
            <RefreshCw size={35} className="su-groups-spinner" />

            <h3>{t("ui.loading_your_groups")}</h3>

            <p>{t("ui.getting_your_communities_ready")}</p>
          </div>
        ) : errorMessage ? (
          /* ERROR STATE */

          <div className="su-groups-empty">
            <AlertCircle size={38} />

            <h3>{t("ui.something_went_wrong")}</h3>

            <p>{errorMessage}</p>

            <button
              type="button"
              className="su-groups-create"
              onClick={loadGroups}
            >{t("ui.try_again")}
            </button>
          </div>
        ) : filteredGroups.length === 0 ? (
          /* EMPTY STATE */

          <div className="su-groups-empty">
            <div className="su-empty-icon">
              {groups.length === 0 ? <Users size={40} /> : <Search size={40} />}
            </div>

            <h3>
              {groups.length === 0
                ? t("ui.your_community_starts_here")
                : t("ui.no_matching_groups")}
            </h3>

            <p>
              {groups.length === 0
                ? t("ui.create_your_first_group_and_invite_your_friends")
                : t("ui.try_another_hobby_or_search_term")}
            </p>

            {groups.length === 0 ? (
              <button
                type="button"
                className="su-groups-create"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus size={18} />{t("ui.create_your_first_group")}
              </button>
            ) : (
              <button
                type="button"
                className="su-groups-create"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedHobby("All");
                }}
              >{t("ui.clear_filters")}
              </button>
            )}
          </div>
        ) : (
          /* GROUP CARDS */

          <div className="su-groups-grid">
            {filteredGroups.map((group) => (
              <button
                type="button"
                className="su-group-card"
                key={group.id}
                onClick={() => setSelectedGroupId(group.id)}
              >
                {/* GROUP IMAGE */}

                <div
                  className="su-group-image"
                  style={{
                    backgroundImage: hobbyImages[group.hobby]
                      ? `url("${hobbyImages[group.hobby]}")`
                      : undefined,
                  }}
                >
                  <span className="su-group-hobby">
                    {group.hobby ? t("ui." + group.hobby.toLowerCase(), { defaultValue: group.hobby }) : t("ui.general")}
                  </span>

                  <span className="su-group-open">
                    <ArrowUpRight size={20} />
                  </span>

                  <h3>{group.name}</h3>
                </div>

                {/* GROUP INFORMATION */}

                <div className="su-group-body">
                  <p className="su-group-description">
                    {group.description || t("ui.no_description_yet")}
                  </p>

                  <div className="su-group-card-footer">
                    {/* MEMBERS */}

                    <div className="su-group-members">
                      <div className="su-group-avatars">
                        {group.members.slice(0, 3).map((member) => (
                          <span key={member.id} title={member.username}>
                            {member.username?.charAt(0).toUpperCase() || "?"}
                          </span>
                        ))}
                      </div>

                      <small>
                        {group.members.length}

                        {group.members.length === 1 ? " member" : " members"}
                      </small>
                    </div>

                    {/* UPCOMING EVENTS */}

                    <span className="su-group-events" title={t("ui.upcoming_events")}>
                      <CalendarDays size={15} />

                      {getUpcomingEvents(group).length}
                    </span>
                  </div>
                </div>
              </button>
            ))}

            {/* CREATE ANOTHER GROUP CARD */}

            <button
              type="button"
              className="su-add-group-card"
              onClick={() => setShowCreateModal(true)}
            >
              <div>
                <Plus size={30} />
              </div>

              <h3>{t("ui.start_something_new")}</h3>

              <p>{t("ui.create_another_community")}</p>
            </button>
          </div>
        )}
      </section>

      {/* CREATE GROUP MODAL */}

      {showCreateModal && (
        <CreateGroupModal
          onClose={() => {
            setShowCreateModal(false);
            setGroupFormError("");
          }}
          onCreate={createGroup}
          errorMessage={groupFormError}
        />
      )}
    </div>
  );
}
