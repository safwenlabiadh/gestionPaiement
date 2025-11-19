const Formateur = require("../models/Formateur");
const bcrypt = require("bcryptjs");

// Inscription
exports.register = async (req, res) => {
  try {
    const { cin, nom, prenom, rib, banque, email, password } = req.body;

    if (!email || !password || !cin || !nom || !prenom || !rib) {
      return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    // Vérifier si email existe déjà
    const existingUser = await Formateur.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    const formateur = await Formateur.create({
      cin,
      nom,
      prenom,
      rib,
      banque,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Compte créé avec succès", user: formateur });
  } catch (error) {
    console.error("Erreur inscription :", error);
    res.status(400).json({ message: "Erreur inscription", error: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Champs manquants" });
    }

    const user = await Formateur.findOne({ email });
    if (!user) return res.status(404).json({ message: "Email incorrect" });

    // Vérification du mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Mot de passe incorrect" });

    res.json({ message: "Connexion réussie", user });
  } catch (error) {
    console.error("Erreur login :", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// Mettre à jour rib et banque
exports.updateBank = async (req, res) => {
  try {
    const { rib, banque } = req.body;
    const user = await Formateur.findOneAndUpdate(
      { cin: req.params.cin },
      { rib, banque },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// Récupérer le profil
exports.getProfile = async (req, res) => {
  try {
    const user = await Formateur.findOne({ cin: req.params.cin });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};
