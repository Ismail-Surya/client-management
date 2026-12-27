import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { parseApiError } from "../api/apiError";
import { ClientForm } from "../components/ClientForm";
import type { Client, ClientRequest, FieldErrors } from "../types/types";

const EMPTY_CLIENT: ClientRequest = {
  firstName: "",
  middleName: null,
  lastName: "",
  email: "",
  mobileNumber: "",
  panNumber: "",
};

export function ClientCreatePage() {
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(values: ClientRequest) {
    setErrorMessage(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await api.post<Client>("/clients", values);
      navigate(`/clients/${response.data.id}`, { replace: true });
    } catch (err) {
      const parsed = parseApiError(err);
      setErrorMessage(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Create Client</h1>
        <Link to="/clients" className="back-link">
          ← Back to list
        </Link>
      </div>

      <ClientForm
        initialValues={EMPTY_CLIENT}
        onSubmit={handleSubmit}
        submitLabel="Create Client"
        submittingLabel="Creating…"
        cancelTo="/clients"
        errorMessage={errorMessage}
        fieldErrors={fieldErrors}
        submitting={submitting}
      />
    </div>
  );
}