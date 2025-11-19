const Formateur = require("../models/Formateur");

exports.register = async (req, res) => {
  try {
    const { cin, nom, prenom, rib, banque, email, pwd } = req.body;
    const formateur = await Formateur.create({
      cin,
      nom,
      prenom,
      rib,
      banque,
      email,
      pwd,
    });
    res.json(formateur);
  } catch (error) {
    res.status(400).json({ message: "Erreur inscription", error });
  }
};

exports.login = async (req, res) => {
  const { email, pwd } = req.body;
  const user = await Formateur.findOne({ email });
  if (!user) return res.status(404).json({ message: "Email incorrect" });
  if (pwd !== user.pwd)
    return res.status(400).json({ message: "Mot de passe incorrect" });
  res.json(user);
};

exports.updateBank = async (req, res) => {
  const { rib, banque } = req.body;
  const user = await Formateur.findOneAndUpdate(
    { cin: req.params.cin },
    { rib, banque },
    { new: true }
  );
  res.json(user);
};

exports.getProfile = async (req, res) => {
  const user = await Formateur.findOne({ cin: req.params.cin });
  res.json(user);
};
