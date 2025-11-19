import React, { useState } from "react";

export default function CoordinateurProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [editMode, setEditMode] = useState(false);
  const [fonction, setFonction] = useState(user?.fonction || "");

  if (!user) {
    return <p>Aucune donnée trouvée. Veuillez vous connecter.</p>;
  }

  const handleSave = () => {
    const updatedUser = {
      ...user,
      fonction,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setEditMode(false);
  };

  const handleCancel = () => {
    setFonction(user.fonction); // Restaurer l'ancienne fonction
    setEditMode(false);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-primary mb-4">
        <i className="bi bi-person-badge me-2"></i>
        Profil Coordinateur
      </h2>

      <div className="card p-4 shadow-sm">
        {/* Informations personnelles */}
        <h5 className="text-secondary mb-3">
          <i className="bi bi-person-lines-fill me-2"></i>Informations personnelles
        </h5>

        <ul className="list-group list-group-flush">
          <li className="list-group-item"><strong>Nom :</strong> {user.nom}</li>
          <li className="list-group-item"><strong>Prénom :</strong> {user.prenom}</li>
          <li className="list-group-item"><strong>CIN :</strong> {user.cin}</li>
        </ul>

        {/* Fonction (modifiable uniquement) */}
        <h5 className="text-secondary mt-4 mb-3">
          <i className="bi bi-briefcase me-2"></i>Fonction
        </h5>

        {!editMode ? (
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Fonction :</strong> {fonction}
            </li>
          </ul>
        ) : (
          <div className="mb-3">
            <label className="form-label">Fonction</label>
            <input
              type="text"
              className="form-control"
              value={fonction}
              onChange={(e) => setFonction(e.target.value)}
            />
          </div>
        )}

        {/* Informations bancaires (lecture seule, pas modifiables) */}
        <h5 className="text-secondary mt-4 mb-3">
          <i className="bi bi-bank me-2"></i>Informations bancaires
        </h5>

        <ul className="list-group list-group-flush">
          <li className="list-group-item"><strong>RIB :</strong> {user.rib}</li>
          <li className="list-group-item"><strong>Banque :</strong> {user.banque}</li>

          {user.banque === "Autre" && (
            <li className="list-group-item">
              <strong>Nom Banque :</strong> {user.banque_autre}
            </li>
          )}
        </ul>
      </div>

      {/* Boutons */}
      <div className="mt-3 text-center">
        {!editMode ? (
          <button
            className="btn btn-outline-primary fw-semibold"
            onClick={() => setEditMode(true)}
          >
            ✏️ Modifier la fonction
          </button>
        ) : (
          <div className="d-flex justify-content-center gap-2">
            <button
              className="btn btn-success fw-semibold"
              onClick={handleSave}
            >
              💾 Enregistrer
            </button>
            <button
              className="btn btn-secondary fw-semibold"
              onClick={handleCancel}
            >
              ❌ Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
