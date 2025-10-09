const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const session = require("express-session");
const { engine } = require("express-handlebars");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const managerRoutes = require("./routes/managerRoutes");
const personnelRoutes = require("./routes/personnelRoutes");

const app = express();

app.engine(
  "hbs",
  engine({
    extname: "hbs",
    defaultLayout: "main",
    layoutsDir: "./views/layouts",
    helpers: {
      eq: (a, b) => a === b,
    },
  })
);

app.set("view engine", "hbs");
app.set("views", "./views");

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(
  session({
    secret: "smartdeliverysecret",
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/", authRoutes);
app.use("/admin", adminRoutes);
app.use("/manager", managerRoutes);
app.use("/personnel", personnelRoutes);

app.use((req, res) =>
  res.status(404).render("error", { message: "Page Not Found" })
);

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
