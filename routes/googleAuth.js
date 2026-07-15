const express = require("express");

const passport = require("passport");

const router = express.Router();


router.get(

    "/google",

    passport.authenticate("google", {

        scope: ["profile", "email"]

    })

);



router.get(

    "/google/callback",

    passport.authenticate("google", {

        failureRedirect: "/"

    }),

    (req, res) => {


        const usuario = {


            id: req.user.id,

            nombre: req.user.displayName,

            correo: req.user.emails[0].value,

            foto: req.user.photos[0].value


        };


        const datosUsuario = encodeURIComponent(

            JSON.stringify(usuario)

        );


        res.redirect(

            `http://localhost:5173/profile?usuario=${datosUsuario}`

        );


    }

);



module.exports = router;