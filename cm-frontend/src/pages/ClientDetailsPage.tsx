import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/api";
import { parseApiError } from "../api/apiError";
import { GroupLink } from "../components/GroupLink";
import { ClientStatus } from "../components/ClientStatus";
import type { Client } from "../types/types";

export function ClientDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<Client>(`/clients/${id}`);
        if (!cancelled) {
          setClient(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(parseApiError(err).message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (id) {
      load();
    } else {
      setLoading(false);
      setError("No client id provided.");
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Client Details</h1>
        <Link to="/clients" className="back-link">
          ← Back to list
        </Link>
      </div>

      <ClientStatus loading={loading} error={error}>
        {client && (
          <div className="details-card">
            <dl className="details-list">
              <dt>First name</dt>
              <dd>{client.firstName}</dd>

              <dt>Middle name</dt>
              <dd>{client.middleName || "—"}</dd>

              <dt>Last name</dt>
              <dd>{client.lastName}</dd>

              <dt>Email</dt>
              <dd>{client.email}</dd>

              <dt>Mobile</dt>
              <dd>{client.mobileNumber}</dd>

              <dt>PAN</dt>
              <dd>{client.panNumber}</dd>
            </dl>

            <div className="details-actions">
              <GroupLink to={`/clients/${client.id}/edit`} group="update">
                Edit
              </GroupLink>{" "}
              <GroupLink to={`/clients/${client.id}/delete`} group="delete">
                Delete
              </GroupLink>
            </div>
          </div>
        )}
      </ClientStatus>
    </div>
  );
}