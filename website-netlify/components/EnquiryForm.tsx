"use client";

import { useEffect, useId, useState } from "react";
import { Mail } from "lucide-react";
import { business, mailtoHref } from "@/lib/business";

const REQUEST_TYPES = [
  "General enquiry",
  "Request more information",
  "Schedule a viewing",
  "Schedule a test drive",
] as const;

/**
 * Enquiry form. The website does not store or send messages itself: the form
 * builds an email addressed to the business and opens it in the visitor's own
 * email app.
 *
 * `defaultVehicleId` preselects a vehicle (used on a vehicle's own page).
 * Without it, a vehicle named in the address (/contact?vehicle=rdx-2016) is
 * preselected instead.
 */
export default function EnquiryForm({
  vehicleOptions,
  defaultVehicleId = "",
  heading = "Send us an enquiry",
}: {
  vehicleOptions: { id: string; label: string }[];
  defaultVehicleId?: string;
  heading?: string;
}) {
  const id = useId();
  const [opened, setOpened] = useState(false);
  const [vehicleId, setVehicleId] = useState(defaultVehicleId);

  useEffect(() => {
    if (defaultVehicleId) return;
    const asked = new URLSearchParams(window.location.search).get("vehicle") ?? "";
    if (vehicleOptions.some((option) => option.id === asked)) setVehicleId(asked);
  }, [defaultVehicleId, vehicleOptions]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    const name = field("name");
    const email = field("email");
    const phone = field("phone");
    const message = field("message");
    const request = field("request") || REQUEST_TYPES[0];
    const preferred = field("preferred");
    const vehicle = vehicleOptions.find((option) => option.id === vehicleId);

    const subject = vehicle ? `${request}: ${vehicle.label}` : `${request} from ${name}`;
    const lines = [`Request: ${request}`, `Name: ${name}`, `Email: ${email}`];
    if (phone) lines.push(`Phone: ${phone}`);
    if (vehicle) lines.push(`Vehicle of interest: ${vehicle.label}`);
    if (preferred) lines.push(`Preferred day and time: ${preferred}`);
    lines.push("", message);

    window.location.href = mailtoHref(subject, lines.join("\n"));
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="card p-5 sm:p-7" data-testid="enquiry-form">
      <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">{heading}</h2>
      <p className="mt-1 text-sm text-muted" data-testid="enquiry-form-note">
        This form opens your email app with your message addressed to {business.email}. It sends an email
        request and does not reserve a vehicle or confirm an appointment until we reply.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="label">
            Name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            className="input"
            data-testid="enquiry-name"
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="label">
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            className="input"
            data-testid="enquiry-email"
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="label">
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            className="input"
            data-testid="enquiry-phone"
          />
        </div>
        <div>
          <label htmlFor={`${id}-vehicle`} className="label">
            Vehicle of interest <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id={`${id}-vehicle`}
            name="vehicle"
            value={vehicleId}
            onChange={(event) => setVehicleId(event.target.value)}
            className="input"
            data-testid="enquiry-vehicle"
          >
            <option value="">No specific vehicle</option>
            {vehicleOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-request`} className="label">
            What would you like to do?
          </label>
          <select id={`${id}-request`} name="request" defaultValue={REQUEST_TYPES[0]} className="input" data-testid="enquiry-request">
            {REQUEST_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-preferred`} className="label">
            Preferred day and time <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={`${id}-preferred`}
            name="preferred"
            type="text"
            maxLength={80}
            placeholder="For example: Saturday afternoon"
            className="input"
            data-testid="enquiry-preferred"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className="label">
            Message
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={5}
            maxLength={1500}
            className="input"
            data-testid="enquiry-message"
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" data-testid="enquiry-submit">
        <Mail size={16} aria-hidden="true" />
        Open Email to Send
      </button>

      <p className="mt-4 text-sm text-ink" role="status" aria-live="polite" data-testid="enquiry-status">
        {opened && (
          <>
            Your email app should now be open with your message ready. Press send there to deliver it. If nothing
            opened, email us at{" "}
            <a href={`mailto:${business.email}`} className="link">
              {business.email}
            </a>{" "}
            or call{" "}
            <a href={`tel:${business.phoneE164}`} className="link">
              {business.phone}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
