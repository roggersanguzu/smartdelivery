const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { readJSON, writeJSON } = require("../helpers/fileHelper");

const deliveriesPath = path.join(__dirname, "../data/deliveries.json");
const usersPath = path.join(__dirname, "../data/users.json");

exports.getDashboard = (req, res) => {
  const deliveries = readJSON(deliveriesPath);
  res.render("managerDashboard", { deliveries, user: req.session.user });
};

exports.assignDelivery = (req, res) => {
  const users = readJSON(usersPath);
  const personnel = users.filter((u) => u.role === "personnel");
  res.render("assignDelivery", { personnel });
};

exports.postAssignDelivery = (req, res) => {
  const deliveries = readJSON(deliveriesPath);
  const newDelivery = {
    id: uuidv4(),
    assignedTo: req.body.personnelId,
    location: req.body.location,
    priority: req.body.priority,
    status: "Pending",
  };
  deliveries.push(newDelivery);
  writeJSON(deliveriesPath, deliveries);
  res.redirect("/manager/dashboard");
};
