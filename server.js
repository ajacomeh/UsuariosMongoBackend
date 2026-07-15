require("dotenv").config();

const express = require("express");

const cors = require("cors");

const session = require("express-session");

const passport = require("passport");

require("./config/passport");

const conectarDB = require("./config/db");

const usuariosRoutes = require("./routes/usuarios");

const authRoutes = require("./routes/auth");

const googleRoutes = require("./routes/googleAuth");

const app = express();

conectarDB();

app.use(cors());

app.use(express.json());

app.use(

    session({

        secret: process.env.SESSION_SECRET,

        resave: false,

        saveUninitialized: false

    })

);

app.use(passport.initialize());

app.use(passport.session());

app.get("/", (req, res) => {

    res.send("Servidor funcionando correctamente");

});

app.use("/usuarios", usuariosRoutes);

app.use("/auth", authRoutes);

app.use("/auth", googleRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);

});