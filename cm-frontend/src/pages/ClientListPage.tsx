import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/api";
import { parseApiError } from "../api/apiError";
import { GroupLink } from "../components/GroupLink";
import { ClientStatus } from "../components/ClientStatus";
import type { Client } from "../types/types";

export function ClientListPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<Client[]>("/clients");
        if (!cancelled) {
          setClients(response.data);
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

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Clients</h1>
        <GroupLink to="/clients/create" group="create">
          + Create Client
        </GroupLink>
      </div>

      <ClientStatus
        loading={loading}
        error={error}
        empty={!loading && !error && clients.length === 0}
        emptyMessage="No clients yet. Create the first one."
      >
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>PAN</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>
                  <Link to={`/clients/${client.id}`}>
                    {client.firstName}{" "}
                    {client.middleName ? `${client.middleName} ` : ""}
                    {client.lastName}
                  </Link>
                </td>
                <td>{client.email}</td>
                <td>{client.mobileNumber}</td>
                <td>{client.panNumber}</td>
                <td className="col-actions">
                  <GroupLink to={`/clients/${client.id}/edit`} group="update">
                    Edit
                  </GroupLink>{" "}
                  <GroupLink to={`/clients/${client.id}/delete`} group="delete">
                    Delete
                  </GroupLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ClientStatus>
    </div>
  );
}