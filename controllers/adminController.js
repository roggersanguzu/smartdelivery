const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { readJSON, writeJSON } = require("../helpers/fileHelper");

const usersPath = path.join(__dirname, "../data/users.json");

exports.getDashboard = (req, res) => {
  const users = readJSON(usersPath);
  const managers = users.filter((u) => u.role === "manager");
  const admins = users.filter((u) => u.role === "admin");
  res.render("adminDashboard", { managers, admins, user: req.session.user });
};

exports.addManager = (req, res) => {
  const users = readJSON(usersPath);
  const newManager = {
    id: uuidv4(),
    role: "manager",
    name: req.body.name,
    username: req.body.username,
    password: req.body.password,
  };
  users.push(newManager);
  writeJSON(usersPath, users);
  res.redirect("/admin/dashboard");
};

exports.addAdmin = (req, res) => {
  const users = readJSON(usersPath);
  const newAdmin = {
    id: uuidv4(),
    role: "admin",
    name: req.body.name,
    username: req.body.username,
    password: req.body.password,
  };
  users.push(newAdmin);
  writeJSON(usersPath, users);
  res.redirect("/admin/dashboard");
};

exports.deleteUser = (req, res) => {
  let users = readJSON(usersPath);
  users = users.filter((u) => u.id !== req.params.id);
  writeJSON(usersPath, users);
  res.redirect("/admin/dashboard");
};
