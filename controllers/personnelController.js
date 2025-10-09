const path = require("path");
const { readJSON, writeJSON } = require("../helpers/fileHelper");
const deliveriesPath = path.join(__dirname, "../data/deliveries.json");

exports.getDashboard = (req, res) => {
  const deliveries = readJSON(deliveriesPath);
  const myDeliveries = deliveries.filter(
    (d) => d.assignedTo === req.session.user.id
  );
  res.render("personnelDashboard", { deliveries: myDeliveries });
};

exports.updateStatus = (req, res) => {
  const deliveries = readJSON(deliveriesPath);
  const delivery = deliveries.find((d) => d.id === req.params.id);
  if (delivery) delivery.status = req.body.status;
  writeJSON(deliveriesPath, deliveries);
  res.redirect("/personnel/dashboard");
};
