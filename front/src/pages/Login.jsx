import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userType) {
      setMessage("Veuillez choisir le type d'utilisateur !");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
        userType,
      });

      setMessage(response.data.message || "Connexion réussie !");
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("userType", userType);

      setTimeout(() => {
        if (userType === "formateur") {
          navigate("/login/formateurProfile");
        } else if (userType === "coordinateur") {
          navigate("/login/coordinateurProfile");
        } else if (userType === "comptable") {
          navigate("/login/comptableProfile");
        }
      }, 800);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Erreur serveur ou connexion refusée !"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "http://localhost:5000/api/reset-password",
        { email: resetEmail }
      );

      setMessage(response.data.message || "Lien de réinitialisation envoyé !");
      setShowReset(false);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Erreur serveur ou connexion refusée !"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{ backgroundColor: "#f2f5f9" }}
    >
      <div className="bg-white p-4 rounded-4 shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-4 fw-bold text-dark">
          <i className="bi bi-person-circle text-primary me-2"></i>
          {showReset ? "Réinitialiser le mot de passe" : "Login"}
        </h3>

        {showReset ? (
          <form onSubmit={handleResetPassword}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Entrer votre e-mail pour réinitialiser le mot de passe
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-envelope"></i>
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Votre e-mail"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 fw-semibold">
              Envoyer le lien
            </button>

            <div className="text-center mt-3">
              <button
                type="button"
                className="btn btn-link text-decoration-none"
                onClick={() => setShowReset(false)}
              >
                ← Retour à la connexion
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Type d'utilisateur */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Type d'utilisateur</label>
              <select
                className="form-select"
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                required
              >
                <option value="">Choisir...</option>
                <option value="formateur">Formateur</option>
                <option value="coordinateur">Coordinateur</option>
                <option value="comptable">Comptable</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-envelope"></i>
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Entrer votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Mot de passe</label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Entrer votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100 fw-semibold mt-2"
              disabled={loading}
            >
              {loading ? "Connexion en cours..." : "Se connecter"}
            </button>

            <div className="text-center mt-3">
              <button
                type="button"
                className="btn btn-link text-decoration-underline text-dark"
                onClick={() => setShowReset(true)}
              >
                Mot de passe oublié ?
              </button>
            </div>
          </form>
        )}

        {message && (
          <div className="alert alert-info mt-3 text-center">{message}</div>
        )}
      </div>
    </div>
  );
}
