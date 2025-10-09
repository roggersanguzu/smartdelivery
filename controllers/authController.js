const path = require("path");
const { readJSON } = require("../helpers/fileHelper");
const usersPath = path.join(__dirname, "../data/users.json");

exports.getLogin = (req, res) => {
  res.render("index");
};

exports.postLogin = (req, res) => {
  const { username, password } = req.body;
  const users = readJSON(usersPath);

  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.render("index", { error: "Invalid credentials" });

  req.session.user = user;
  if (user.role === "admin") return res.redirect("/admin/dashboard");
  if (user.role === "manager") return res.redirect("/manager/dashboard");
  if (user.role === "personnel") return res.redirect("/personnel/dashboard");
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect("/"));
};
