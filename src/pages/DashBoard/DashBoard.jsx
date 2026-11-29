import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

import "../../styles/dashboard.css";

import ActivityModal from "./ActivityModal";
import Hobbies from "./components/Hobbies";
import Activities from "./components/Activities";
import AddActivityForm from "./components/AddActivityForm";

import hobbyImages from "../../data/hobbyImages";

const defaultParticipants = {
  Football: 12,
  Baseball: 12,
  Reading: 10,
  Tennis: 2,
  Music: 6,
  Art: 5,
  Hiking: 5,
  Gaming: 4,
  Photography: 4,
  Chess: 2,
};

export default function DashBoard() {
  const { t, i18n } = useTranslation();
  const [selectedHobby, setSelectedHobby] = useState(null);
  const [activities, setActivities] = useState([]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [activityName, setActivityName] = useState("");
  const [maxParticipants, setMaxParticipants] = useState(12);

  const [selectedActivity, setSelectedActivity] = useState(null);

  const [activityError, setActivityError] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  /* =========================================
     LOAD ACTIVITIES
  ========================================= */

  async function loadActivities() {
    const { data, error } = await supabase
      .from("activities")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Loading activities failed:", error.message);

      return;
    }

    setActivities((previousActivities) =>
      (data ?? []).map((activity) => ({
        id: activity.id,
        name: activity.name,
        hobby: activity.hobby,
        maxParticipants: activity.max_participants,
        createdBy: activity.created_by,

        participants:
          previousActivities.find((previous) => previous.id === activity.id)
            ?.participants ?? [],
      })),
    );
  }

  /* =========================================
     INITIALIZE AUTHENTICATION
  ========================================= */

  useEffect(() => {
    async function initialize() {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        console.error("Session error:", sessionError.message);

        return;
      }

      if (!session) {
        return;
      }

      await loadActivities();
    }

    initialize();
  }, []);

  /* =========================================
     OPEN / CLOSE ADD ACTIVITY FORM
  ========================================= */

  function openAddForm() {
    if (!selectedHobby) return;

    setActivityError("");
    setActivityName("");

    setMaxParticipants(defaultParticipants[selectedHobby] ?? 12);

    setShowAddForm(true);
  }

  function closeAddForm() {
    if (isCreating) return;

    setShowAddForm(false);
    setActivityError("");
  }

  /* =========================================
     CREATE ACTIVITY
  ========================================= */

  async function addActivity() {
    if (isCreating) return;

    setActivityError("");

    const capacity = Number(maxParticipants);

    if (!selectedHobby || !activityName.trim()) {
      setActivityError(t("ui.please_enter_an_activity_name"));
      return;
    }

    if (!Number.isInteger(capacity) || capacity < 1) {
      setActivityError(t("ui.please_enter_a_valid_number_of_participants"));

      return;
    }

    setIsCreating(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(t("ui.user_is_not_authenticated"));
      }

      console.log("Creating activity as:", user.id);
      const { error } = await supabase.from("activities").insert({
        name: activityName.trim(),
        hobby: selectedHobby,
        max_participants: capacity,
        created_by: user.id,
      });

      if (error) {
        throw new Error(error.message);
      }

      await loadActivities();

      setActivityName("");

      setMaxParticipants(defaultParticipants[selectedHobby] ?? 12);

      setShowAddForm(false);
    } catch (error) {
      console.error("Error creating activity:", error.message);

      setActivityError(error.message || t("ui.failed_to_create_activity"));
    } finally {
      setIsCreating(false);
    }
  }

  /* =========================================
     REMOVE ACTIVITY
  ========================================= */

  async function removeActivity(id) {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error(t("ui.you_are_not_authenticated"));
    }

    const { data: activity, error: activityError } = await supabase
      .from("activities")
      .select("id, created_by")
      .eq("id", id)
      .single();

    if (activityError) {
      throw new Error(activityError.message);
    }

    console.log("Activity ID:", id);
    console.log("Activity creator:", activity.created_by);
    console.log("Current user:", user.id);

    if (activity.created_by !== user.id) {
      throw new Error(t("ui.only_the_activity_creator_can_remove_it"));
    }

    const { data, error } = await supabase
      .from("activities")
      .delete()
      .eq("id", id)
      .select("id");

    if (error) {
      throw new Error(error.message);
    }

    if (!data?.length) {
      throw new Error(t("ui.deletion_denied_check_database_permissions"));
    }

    setActivities((previous) =>
      previous.filter((activity) => activity.id !== id),
    );

    setSelectedActivity((previous) => (previous === id ? null : previous));
  }

  /* =========================================
     JOIN ACTIVITY
  ========================================= */

  function joinActivity(id) {
    setActivities((previous) =>
      previous.map((activity) => {
        if (
          activity.id !== id ||
          activity.participants.includes(t("ui.you")) ||
          activity.participants.length >= activity.maxParticipants
        ) {
          return activity;
        }

        return {
          ...activity,
          participants: [...activity.participants, t("ui.you")],
        };
      }),
    );
  }

  /* =========================================
     LEAVE ACTIVITY
  ========================================= */

  function leaveActivity(id) {
    setActivities((previous) =>
      previous.map((activity) =>
        activity.id === id
          ? {
              ...activity,
              participants: activity.participants.filter(
                (participant) => participant !== "You",
              ),
            }
          : activity,
      ),
    );
  }

  /* =========================================
     SELECT HOBBY
  ========================================= */

  function selectHobby(hobby) {
    const nextHobby = selectedHobby === hobby ? null : hobby;

    setSelectedHobby(nextHobby);
    setShowAddForm(false);
    setActivityError("");

    if (nextHobby) {
      setMaxParticipants(defaultParticipants[nextHobby] ?? 12);
    }
  }

  /* =========================================
     FILTER ACTIVITIES
  ========================================= */

  const generalActivities = Object.values(
    activities.reduce((acc, activity) => {
      if (activity.hobby && !acc[activity.hobby]) {
        acc[activity.hobby] = activity;
      }

      return acc;
    }, {}),
  );

  const displayedActivities = selectedHobby
    ? activities.filter((activity) => activity.hobby === selectedHobby)
    : generalActivities;

  const openActivity =
    activities.find((activity) => activity.id === selectedActivity) ?? null;

  /* =========================================
     DASHBOARD
  ========================================= */

  return (
    <div className="squad-dashboard">
      <Hobbies selectedHobby={selectedHobby} onSelect={selectHobby} />

      <Activities
        selectedHobby={selectedHobby}
        displayedActivities={displayedActivities}
        hobbyImages={hobbyImages}
        onOpen={setSelectedActivity}
        onRemove={removeActivity}
        onAdd={openAddForm}
      />

      {/* ADD ACTIVITY MODAL */}

      {showAddForm && selectedHobby && (
        <div className="addActivityOverlay" onClick={closeAddForm}>
          <div
            className="addActivityModal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={t("ui.create_activity")}
          >
            <AddActivityForm
              selectedHobby={selectedHobby}
              activityName={activityName}
              setActivityName={setActivityName}
              maxParticipants={maxParticipants}
              setMaxParticipants={setMaxParticipants}
              onCreate={addActivity}
              onCancel={closeAddForm}
            />

            {isCreating && (
              <p className="addActivityLoading">{t("ui.creating_activity")}</p>
            )}

            {activityError && (
              <p className="addActivityError" role="alert">
                {activityError}
              </p>
            )}
          </div>
        </div>
      )}

      {/* ACTIVITY DETAILS MODAL */}

      <ActivityModal
        activity={openActivity}
        onClose={() => setSelectedActivity(null)}
        onJoin={joinActivity}
        onLeave={leaveActivity}
      />
    </div>
  );
}
