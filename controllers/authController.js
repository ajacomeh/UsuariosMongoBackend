const Usuario = require("../models/Usuario");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Registro
const registrar = async (req, res) => {
    try {
        const { nombre, correo, contraseña } = req.body;
        const existe = await Usuario.findOne({ correo });
        if (existe) {
            return res.status(400).json({
                mensaje: "El correo ya está registrado"
            });
        }

        const passwordHash = await bcrypt.hash(contraseña, 10);
        const usuario = new Usuario({
            nombre,
            correo,
            contraseña: passwordHash
        });

        await usuario.save();

        res.status(201).json({
            mensaje: "Usuario registrado correctamente"
        });

    } catch (error) {

        res.status(500).json({

            mensaje: error.message

        });

    }

};

// Login
const login = async (req, res) => {

    try {

        const { correo, contraseña } = req.body;

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {

            return res.status(404).json({

                mensaje: "Usuario no encontrado"

            });

        }

        const coincide = await bcrypt.compare(

            contraseña,

            usuario.contraseña

        );

        if (!coincide) {

            return res.status(401).json({

                mensaje: "Contraseña incorrecta"

            });

        }

        const token = jwt.sign(

            {

                id: usuario._id,

                correo: usuario.correo

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "2h"

            }

        );

        res.json({

            mensaje: "Login correcto",

            token

        });

    } catch (error) {

        res.status(500).json({

            mensaje: error.message

        });

    }

};

module.exports = {

    registrar,

    login

};