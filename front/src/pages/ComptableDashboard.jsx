import { useState } from "react";

export default function ComptableDashboard() {
  const [users, setUsers] = useState([
    { id: 1, nom: "Mouna", prenom: "Trabelsi", role: "formateur", actif: true },
    { id: 2, nom: "Ali", prenom: "Ben Salah", role: "coordinateur", actif: false },
    { id: 3, nom: "Nadia", prenom: "Kefi", role: "formateur", actif: true },
  ]);

  const toggleStatus = (id) => {
    const updated = users.map((u) =>
      u.id === id ? { ...u, actif: !u.actif } : u
    );
    setUsers(updated);
  };

  return (
    <div className="container py-4">
      <h2 className="text-center fw-bold mb-4 text-primary">
        Tableau de bord du comptable
      </h2>

      <div className="card shadow rounded-4 p-3">
        <h5 className="fw-semibold mb-3">Liste des comptes</h5>

        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Rôle</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.nom}</td>
                <td>{u.prenom}</td>
                <td>{u.role}</td>
                <td>
                  {u.actif ? (
                    <span className="badge bg-success">Actif</span>
                  ) : (
                    <span className="badge bg-danger">Désactivé</span>
                  )}
                </td>
                <td>
                  <button
                    className={`btn btn-sm ${
                      u.actif ? "btn-outline-danger" : "btn-outline-success"
                    }`}
                    onClick={() => toggleStatus(u.id)}
                  >
                    {u.actif ? "Désactiver" : "Activer"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
