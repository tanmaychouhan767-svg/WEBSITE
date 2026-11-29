"use client";

import { useState } from "react";

type ConsultationBookingProps = {
  url?: string;
  unavailableNotice: string;
};

export function ConsultationBooking({
  url,
  unavailableNotice,
}: ConsultationBookingProps) {
  const [calendarRequested, setCalendarRequested] = useState(false);
  const label = (
    <>Book a growth consultation <span aria-hidden="true">↗</span></>
  );

  if (!url) {
    return (
      <>
        <a className="btn" id="book" href="#booking-status">{label}</a>
        <p className="notice" id="booking-status" role="status">{unavailableNotice}</p>
      </>
    );
  }

  return (
    <details
      className="booking"
      onToggle={(event) => {
        if (event.currentTarget.open) setCalendarRequested(true);
      }}
    >
      <summary className="btn" id="book">{label}</summary>
      <div className="booking-panel">
        <p className="notice">
          Calendly provides the booking calendar. Share only business contact
          details and scheduling information. Please leave out patient or medical information.
        </p>
        <a className="booking-fallback" href={url} referrerPolicy="no-referrer">
          Open the booking calendar on Calendly
        </a>
        {calendarRequested && (
          <iframe
            className="booking-calendar"
            src={url}
            title="Schedule a VAJREX growth consultation with Calendly"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        )}
      </div>
    </details>
  );
}
