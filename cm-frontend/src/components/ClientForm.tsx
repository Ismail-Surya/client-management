import { useState } from "react";
import type { FormEvent } from "react";
import type { ClientRequest, FieldErrors } from "../types/types";

interface ClientFormProps {
  initialValues: ClientRequest;
  onSubmit: (values: ClientRequest) => Promise<void>;
  submitLabel: string;
  submittingLabel: string;
  cancelTo: string;
  errorMessage: string | null;
  fieldErrors: FieldErrors;
  submitting: boolean;
}

/**
 * Mode-agnostic client form: controlled inputs + HTML validation mirroring
 * ClientRequest. The parent page owns the HTTP call and navigation.
 */
export function ClientForm({
  initialValues,
  onSubmit,
  submitLabel,
  submittingLabel,
  cancelTo,
  errorMessage,
  fieldErrors,
  submitting,
}: ClientFormProps) {
  const [firstName, setFirstName] = useState(initialValues.firstName);
  const [middleName, setMiddleName] = useState(initialValues.middleName ?? "");
  const [lastName, setLastName] = useState(initialValues.lastName);
  const [email, setEmail] = useState(initialValues.email);
  const [mobileNumber, setMobileNumber] = useState(initialValues.mobileNumber);
  const [panNumber, setPanNumber] = useState(initialValues.panNumber);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await onSubmit({
      firstName,
      middleName: middleName.trim() === "" ? null : middleName,
      lastName,
      email,
      mobileNumber,
      panNumber,
    });
  }

  return (
    <form className="client-form" onSubmit={handleSubmit}>
      {errorMessage && <div className="form-error">{errorMessage}</div>}

      <label>
        First name
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
          maxLength={50}
          autoFocus
        />
        {fieldErrors.firstName && (
          <span className="field-error">{fieldErrors.firstName}</span>
        )}
      </label>

      <label>
        Middle name
        <input
          type="text"
          value={middleName}
          onChange={(e) => setMiddleName(e.target.value)}
          maxLength={50}
        />
        {fieldErrors.middleName && (
          <span className="field-error">{fieldErrors.middleName}</span>
        )}
      </label>

      <label>
        Last name
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
          maxLength={50}
        />
        {fieldErrors.lastName && (
          <span className="field-error">{fieldErrors.lastName}</span>
        )}
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          maxLength={100}
        />
        {fieldErrors.email && (
          <span className="field-error">{fieldErrors.email}</span>
        )}
      </label>

      <label>
        Mobile number
        <input
          type="text"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          required
          pattern="[0-9]{10}"
          title="10 digits"
          maxLength={10}
        />
        {fieldErrors.mobileNumber && (
          <span className="field-error">{fieldErrors.mobileNumber}</span>
        )}
      </label>

      <label>
        PAN number
        <input
          type="text"
          value={panNumber}
          onChange={(e) => setPanNumber(e.target.value)}
          required
          pattern="[A-Z]{5}[0-9]{4}[A-Z]"
          title="Format: ABCDE1234F"
          maxLength={10}
        />
        {fieldErrors.panNumber && (
          <span className="field-error">{fieldErrors.panNumber}</span>
        )}
      </label>

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? submittingLabel : submitLabel}
        </button>
        <a href={cancelTo} className="btn-cancel">
          Cancel
        </a>
      </div>
    </form>
  );
}