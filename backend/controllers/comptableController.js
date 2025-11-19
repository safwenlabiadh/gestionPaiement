const Formateur = require("../models/Formateur");
const Coordinateur = require("../models/Coordinateur");

exports.getAllUsers = async (req, res) => {
  const formateurs = await Formateur.find();
  const coordinateurs = await Coordinateur.find();
  res.json({ formateurs, coordinateurs });
};
