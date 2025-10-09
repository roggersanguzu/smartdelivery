function ensureAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect("/");
}

function ensureRole(role) {
  return (req, res, next) => {
    if (req.session.user && req.session.user.role === role) return next();
    res.render("error", { message: "Unauthorized Access" });
  };
}

module.exports = { ensureAuthenticated, ensureRole };
