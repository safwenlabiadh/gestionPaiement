const Formateur = require("../models/Formateur");
const Coordinateur = require("../models/Coordinateur");

exports.register = async (req, res) => {
  try {
    const {
      userType,
      cin,
      nom,
      prenom,
      rib,
      banque,
      email,
      password,
      fonction,
      specialite
    } = req.body;

    if (!userType || !email || !password) {
      return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    let user;
    if (userType === "formateur") {
      user = await Formateur.create({
        cin,
        nom,
        prenom,
        rib,
        banque,
        email,
        pwd: password,
        specialite
      });
    } else if (userType === "coordinateur") {
      user = await Coordinateur.create({
        cin,
        nom,
        prenom,
        fonction,
        rib,
        banque,
        email,
        pwd: password
      });
    } else {
      return res.status(400).json({ message: "Type d'utilisateur invalide" });
    }

    res.status(201).json({ message: "Compte créé avec succès", user });
  } catch (error) {
    console.error("Erreur register :", error.message);
    res.status(400).json({ message: "Erreur inscription", error: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password, userType } = req.body;
    if (!email || !password || !userType)
      return res.status(400).json({ message: "Champs manquants" });

    let user;
    if (userType === "formateur") user = await Formateur.findOne({ email });
    else if (userType === "coordinateur") user = await Coordinateur.findOne({ email });
    else return res.status(400).json({ message: "Type d'utilisateur invalide" });

    if (!user) return res.status(404).json({ message: "Email incorrect" });
    if (user.pwd !== password) return res.status(400).json({ message: "Mot de passe incorrect" });

    res.json({ message: "Connexion réussie", user });
  } catch (error) {
    console.error("Erreur login :", error.message);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};
