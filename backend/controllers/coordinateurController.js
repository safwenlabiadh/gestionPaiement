const Coordinateur = require("../models/Coordinateur");

exports.register = async (req, res) => {
  try {
    const { cin, nom, prenom, fonction, rib, banque, email, password } = req.body;
    const c = await Coordinateur.create({
      cin,
      nom,
      prenom,
      fonction,
      rib,
      banque,
      email,
      password,
    });
    res.json(c);
  } catch (error) {
    res.status(400).json({ message: "Erreur inscription", error });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await Coordinateur.findOne({ email });
  if (!user) return res.status(404).json({ message: "Email incorrect" });
  if (password !== user.password)
    return res.status(400).json({ message: "Mot de passe incorrect" });
  res.json(user);
};

exports.updateFonction = async (req, res) => {
  const { fonction } = req.body;
  const user = await Coordinateur.findOneAndUpdate(
    { cin: req.params.cin },
    { fonction },
    { new: true }
  );
  res.json(user);
};

exports.getProfile = async (req, res) => {
  const user = await Coordinateur.findOne({ cin: req.params.cin });
  res.json(user);
};
