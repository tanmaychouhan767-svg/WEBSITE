"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";

const BookingContext = createContext<{ url?: string; open: (trigger: HTMLElement) => void }>({
  open() {},
});

export function BookingProvider({ url, children }: { url?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  function showBooking(element: HTMLElement) {
    trigger.current = element;
    dialog.current?.showModal();
    setOpen(true);
  }

  return (
    <BookingContext.Provider value={{ url, open: showBooking }}>
      {children}
      <dialog ref={dialog} className="booking-dialog" aria-labelledby="booking-title" onClose={() => {
        setOpen(false);
        trigger.current?.focus();
      }}>
        <div className="booking-heading">
          <h2 id="booking-title">Growth consultation</h2>
          <form method="dialog"><button type="submit" aria-label="Close booking" autoFocus>×</button></form>
        </div>
        {url ? (
          <>
            <p>Share only business contact and scheduling information. Leave out patient or medical information.</p>
            <a className="text-link" href={url} referrerPolicy="no-referrer">Open the booking calendar on Calendly</a>
            {open && <iframe className="booking-calendar" src={url} title="Schedule a VAJREX growth consultation with Calendly" loading="lazy" referrerPolicy="no-referrer" />}
          </>
        ) : <p role="status">The booking calendar is currently unavailable.</p>}
      </dialog>
    </BookingContext.Provider>
  );
}

export function BookingLink({ children, className = "btn" }: { children: ReactNode; className?: string }) {
  const booking = useContext(BookingContext);
  if (!booking.url) {
    return <button type="button" className={className} onClick={(event) => booking.open(event.currentTarget)}>{children}</button>;
  }
  return (
    <a className={className} href={booking.url} onClick={(event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      booking.open(event.currentTarget);
    }} referrerPolicy="no-referrer">{children}</a>
  );
}
