import { useTranslation } from "react-i18next";
import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays
} from "lucide-react";

export default function GroupCalendar({
  events = [],
  onEventClick
}) {
  const { t, i18n } = useTranslation();
  const [currentDate, setCurrentDate] = useState(
    new Date()
  );

  const today = new Date();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const monthName = currentDate.toLocaleString(
    i18n.language === "ar" ? "ar" : "en-US",
    {
      month: "long"
    }
  );

  function previousMonth() {
    setCurrentDate(
      new Date(year, month - 1, 1)
    );
  }

  function nextMonth() {
    setCurrentDate(
      new Date(year, month + 1, 1)
    );
  }

  const days = [
    ...Array(firstDay).fill(null),

    ...Array.from(
      { length: daysInMonth },
      (_, i) => i + 1
    )
  ];

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  function getEventsForDay(day) {
    if (day === null) return [];

    const date = [
      year,

      String(month + 1).padStart(2, "0"),

      String(day).padStart(2, "0")

    ].join("-");

    return events
      .filter(event => event.date === date)
      .sort((a, b) =>
        (a.time || "").localeCompare(b.time || "")
      );
  }

  function isToday(day) {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  }

  return (
    <div className="sg-calendar">

      {/* CALENDAR HEADER */}

      <div className="sg-calendar-header">

        <div className="sg-calendar-title">

          <CalendarDays size={22} />

          <h3>
            {monthName} {year}
          </h3>

        </div>

        <div className="sg-calendar-navigation">

          <button
            className="sg-calendar-today"
            onClick={() => setCurrentDate(new Date())}
          >{t("ui.today")}
          </button>

          <button
            className="sg-icon-button"
            aria-label={t("ui.previous_month")}
            onClick={previousMonth}
          >
            <ChevronLeft size={19} />
          </button>

          <button
            className="sg-icon-button"
            aria-label={t("ui.next_month")}
            onClick={nextMonth}
          >
            <ChevronRight size={19} />
          </button>

        </div>

      </div>

      {/* CALENDAR GRID */}

      <div className="sg-calendar-grid">

        {[
          t("ui.sun"),
          t("ui.mon"),
          t("ui.tue"),
          t("ui.wed"),
          t("ui.thu"),
          t("ui.fri"),
          t("ui.sat")
        ].map(day => (

          <div
            className="sg-calendar-weekday"
            key={day}
          >
            {day}
          </div>

        ))}

        {days.map((day, index) => (

          <div
            className={`sg-calendar-day ${
              day === null ? "empty" : ""
            } ${
              isToday(day) ? "today" : ""
            }`}
            key={index}
          >

            {day !== null && (
              <span className="sg-calendar-day-number">
                {day}
              </span>
            )}

            <div className="sg-calendar-day-events">

              {getEventsForDay(day).map(event => (

                <button
                  key={event.id}
                  className={`sg-calendar-event ${
                    event.status === "cancelled"
                      ? "cancelled"
                      : ""
                  }`}
                  title={event.name}
                  onClick={() => onEventClick(event)}
                >

                  <span>
                    {event.time?.slice(0, 5)}
                  </span>

                  <strong>{event.name}</strong>

                </button>

              ))}

            </div>

          </div>

        ))}

      </div>

      {/* CALENDAR LEGEND */}

      <div className="sg-calendar-legend">

        <span>
          <i className="active-event" />{t("ui.scheduled_event")}
        </span>

        <span>
          <i className="cancelled-event" />{t("ui.cancelled_event")}
        </span>

      </div>

    </div>
  );
}