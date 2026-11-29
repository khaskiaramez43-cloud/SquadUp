import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import EventCard from "./EventCard";
import GroupCalendar from "./GroupCalendar";

import {
  ArrowLeft,
  Users,
  UserPlus,
  CalendarDays,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ShieldCheck,
  List,
  Calendar,
  MoreHorizontal
} from "lucide-react";

import hobbyImages from "../../../data/hobbyImages";
import "../../../styles/groupDetailsPremium.css";

export default function GroupDetails({
  group,
  onBack,
  onInvite,
  onCreateEvent,
  onResponse,
  currentUserId,
  onEdit,
  onDelete,
  onLeave,
  onEditEvent,
  onCancelEvent
}) {
  const { t, i18n } = useTranslation();
  const events = group.events ?? [];
  const members = group.members ?? [];

  const [eventView, setEventView] = useState("list");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  const selectedEvent = events.find(
    event => event.id === selectedEventId
  );

  const isOwner = group.created_by === currentUserId;

  function canEditEvent(event) {
    return Boolean(
      currentUserId &&
      (
        isOwner ||
        event.created_by === currentUserId
      )
    );
  }

  const sortedEvents = [...events].sort((a, b) =>
    `${a.date}T${a.time}`.localeCompare(
      `${b.date}T${b.time}`
    )
  );

  return (
    <div className="sg-details-page">

      {/* TOP NAVIGATION */}

      <div className="sg-details-navigation">

        <button
          className="sg-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={18} />{t("ui.back_to_groups")}
        </button>

        <div className="sg-navigation-label">{t("ui.your_groups")} {group.name}
        </div>

      </div>

      {/* GROUP BANNER */}

      <header className="sg-group-hero">

        <div
          className="sg-group-cover"
          style={{
            backgroundImage: hobbyImages[group.hobby]
              ? `url("${hobbyImages[group.hobby]}")`
              : undefined
          }}
        >
          <span className="sg-hobby-tag">
            {group.hobby ? t("ui." + group.hobby.toLowerCase(), { defaultValue: group.hobby }) : t("ui.general")}
          </span>
        </div>

        <div className="sg-hero-content">

          <div className="sg-hero-information">

            <h1>{group.name}</h1>

            <p>
              {group.description ||
                t("ui.no_description_provided")}
            </p>

            <div className="sg-hero-meta">

              <span>
                <Users size={16} />
                {members.length}{t("ui.members")}
              </span>

              <span>
                <CalendarDays size={16} />
                {events.length}{t("ui.events")}
              </span>

              {isOwner && (
                <span className="sg-owner-label">
                  <ShieldCheck size={16} />{t("ui.group_admin")}
                </span>
              )}

            </div>

          </div>

          <div className="sg-hero-actions">

            <button
              className="sg-primary-button"
              onClick={onInvite}
            >
              <UserPlus size={18} />{t("ui.invite_members")}
            </button>

            {/* GROUP SETTINGS */}

            <div className="sg-settings-wrapper">

              <button
                className="sg-icon-button"
                title={t("ui.group_settings")}
                aria-label={t("ui.group_settings")}
                aria-expanded={showSettings}
                onClick={() =>
                  setShowSettings(prev => !prev)
                }
              >
                <MoreHorizontal size={23} />
              </button>

              {showSettings && (
                <div className="sg-settings-menu">

                  {isOwner && (
                    <>
                      <button
                        onClick={() => {
                          setShowSettings(false);
                          onEdit();
                        }}
                      >
                        <Pencil size={16} />{t("ui.edit_group")}
                      </button>

                      <button
                        className="sg-danger-action"
                        onClick={() => {
                          setShowSettings(false);
                          onDelete();
                        }}
                      >
                        <Trash2 size={16} />{t("ui.delete_group")}
                      </button>
                    </>
                  )}

                  {currentUserId && !isOwner && (
                    <button
                      className="sg-danger-action"
                      onClick={() => {
                        setShowSettings(false);
                        onLeave();
                      }}
                    >
                      <LogOut size={16} />{t("ui.leave_group")}
                    </button>
                  )}

                </div>
              )}

            </div>

          </div>

        </div>

      </header>

      {/* MAIN CONTENT */}

      <div className="sg-details-layout">

        {/* MEMBERS SIDEBAR */}

        <aside className="sg-members-panel">

          <div className="sg-panel-heading">

            <div className="sg-panel-title">
              <Users size={20} />
              <h2>{t("ui.members_")}</h2>
            </div>

            <span className="sg-count">
              {members.length}
            </span>

          </div>

          {members.length === 0 ? (

            <div className="sg-small-empty">
              <Users size={30} />
              <p>{t("ui.no_members_yet")}</p>
            </div>

          ) : (

            <div className="sg-members-list">

              {members.map((member, index) => {

                const isAdmin =
                  member.role === "admin" ||
                  member.id === group.created_by;

                return (
                  <div
                    className="sg-member-row"
                    key={member.id}
                  >

                    <div
                      className={`sg-member-avatar avatar-${index % 5}`}
                    >
                      {member.username
                        ?.charAt(0)
                        .toUpperCase() || "?"}
                    </div>

                    <div className="sg-member-information">

                      <strong>
                        {member.username || t("ui.unknown_user")}

                        {member.id === currentUserId && (
                          <small>{t("ui.you_")}</small>
                        )}
                      </strong>

                      <span>
                        {isAdmin ? t("ui.admin") : t("ui.member")}
                      </span>

                    </div>

                    {isAdmin && (
                      <ShieldCheck
                        className="sg-admin-icon"
                        size={18}
                      />
                    )}

                  </div>
                );
              })}

            </div>

          )}

          <button
            className="sg-invite-outline"
            onClick={onInvite}
          >
            <UserPlus size={17} />{t("ui.invite_members")}
          </button>

        </aside>

        {/* EVENTS PANEL */}

        <section className="sg-events-panel">

          <div className="sg-panel-heading">

            <div className="sg-panel-title">
              <CalendarDays size={22} />
              <h2>{t("ui.events_")}</h2>

              <span className="sg-count">
                {events.length}
              </span>
            </div>

            <button
              className="sg-primary-button"
              onClick={onCreateEvent}
            >
              <Plus size={18} />{t("ui.create_event")}
            </button>

          </div>

          {/* VIEW SWITCH */}

          <div className="sg-events-toolbar">

            <div className="sg-view-switch">

              <button
                className={
                  eventView === "list" ? "active" : ""
                }
                onClick={() => setEventView("list")}
              >
                <List size={17} />{t("ui.list_view")}
              </button>

              <button
                className={
                  eventView === "calendar" ? "active" : ""
                }
                onClick={() => setEventView("calendar")}
              >
                <Calendar size={17} />{t("ui.calendar")}
              </button>

            </div>

          </div>

          {/* EVENTS */}

          {eventView === "calendar" ? (

            <GroupCalendar
              events={events}
              onEventClick={event =>
                setSelectedEventId(event.id)
              }
            />

          ) : events.length === 0 ? (

            <div className="sg-events-empty">

              <div className="sg-empty-calendar">
                <CalendarDays size={38} />
              </div>

              <h3>{t("ui.nothing_planned_yet")}</h3>

              <p>{t("ui.create_your_first_event_and_bring_everyone_together")}
              </p>

              <button
                className="sg-primary-button"
                onClick={onCreateEvent}
              >
                <Plus size={18} />{t("ui.create_first_event")}
              </button>

            </div>

          ) : (

            <div className="sg-events-list">

              {sortedEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onResponse={onResponse}
                  currentUserId={currentUserId}
                  onEdit={onEditEvent}
                  onCancel={onCancelEvent}
                  canEdit={canEditEvent(event)}
                />
              ))}

            </div>

          )}

        </section>

      </div>

      {/* CALENDAR EVENT DETAILS */}

      {selectedEvent && (
        <div
          className="sg-calendar-overlay"
          onClick={() => setSelectedEventId(null)}
        >

          <div
            className="sg-calendar-modal"
            role="dialog"
            aria-modal="true"
            aria-label={t("ui.event_details")}
            onClick={e => e.stopPropagation()}
          >

            <div className="sg-calendar-modal-header">

              <h2>{t("ui.event_details_")}</h2>

              <button
                className="sg-icon-button"
                aria-label={t("ui.close_event_details")}
                onClick={() => setSelectedEventId(null)}
              >
                ×
              </button>

            </div>

            <EventCard
              event={selectedEvent}
              currentUserId={currentUserId}
              onResponse={onResponse}
              canEdit={canEditEvent(selectedEvent)}

              onEdit={event => {
                setSelectedEventId(null);
                onEditEvent(event);
              }}

              onCancel={event => {
                setSelectedEventId(null);
                onCancelEvent(event);
              }}
            />

          </div>

        </div>
      )}

    </div>
  );
}