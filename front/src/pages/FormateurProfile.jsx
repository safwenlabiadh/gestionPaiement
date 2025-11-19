import React, { useState } from "react";

export default function FormateurProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 États internes pour la modification
  const [editMode, setEditMode] = useState(false);
  const [rib, setRib] = useState(user?.rib || "");
  const [banque, setBanque] = useState(user?.banque || "");
  const [banqueAutre, setBanqueAutre] = useState(user?.banque_autre || "");

  if (!user) {
    return <p>Aucune donnée trouvée. Veuillez vous connecter.</p>;
  }

  // 💾 Sauvegarde des données bancaires
  const handleSave = () => {
    const updatedUser = {
      ...user,
      rib,
      banque,
      banque_autre: banque === "Autre" ? banqueAutre : "",
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setEditMode(false);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-primary mb-4">
        <i className="bi bi-person-video3 me-2"></i>
        Profil Formateur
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
          <li className="list-group-item"><strong>Spécialité :</strong> {user.specialite}</li>
        </ul>

        {/* Informations bancaires */}
        <h5 className="text-secondary mt-4 mb-3">
          <i className="bi bi-bank me-2"></i>Informations bancaires
        </h5>

        {!editMode ? (
          <ul className="list-group list-group-flush">
            <li className="list-group-item"><strong>RIB :</strong> {rib}</li>
            <li className="list-group-item"><strong>Banque :</strong> {banque}</li>
            {banque === "Autre" && (
              <li className="list-group-item">
                <strong>Nom Banque :</strong> {banqueAutre}
              </li>
            )}
          </ul>
        ) : (
          <div>
            <div className="mb-3">
              <label className="form-label">RIB</label>
              <input
                type="text"
                className="form-control"
                value={rib}
                onChange={(e) => setRib(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Banque</label>
              <select
                className="form-select"
                value={banque}
                onChange={(e) => setBanque(e.target.value)}
              >
                <option value="BIAT">BIAT</option>
                <option value="BNA">BNA</option>
                <option value="ATB">ATB</option>
                <option value="Amen Bank">Amen Bank</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            {banque === "Autre" && (
              <div className="mb-3">
                <label className="form-label">Nom de la Banque</label>
                <input
                  type="text"
                  className="form-control"
                  value={banqueAutre}
                  onChange={(e) => setBanqueAutre(e.target.value)}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Boutons de modification */}
      <div className="mt-3 text-center">
        {!editMode ? (
          <button
            className="btn btn-outline-primary fw-semibold"
            onClick={() => setEditMode(true)}
          >
            ✏️ Modifier les informations bancaires
          </button>
        ) : (
          <div className="d-flex justify-content-center gap-2">
            <button className="btn btn-success fw-semibold" onClick={handleSave}>
              💾 Enregistrer
            </button>

            <button
              className="btn btn-secondary fw-semibold"
              onClick={() => {
                setEditMode(false);
                setRib(user.rib);
                setBanque(user.banque);
                setBanqueAutre(user.banque_autre || "");
              }}
            >
              ❌ Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
