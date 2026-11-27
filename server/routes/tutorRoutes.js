const express = require("express");
const router = express.Router();
const tutorControllers = require("../controllers/tutorControllers.js");

// LOGIN
router.post("/login", tutorControllers.login);

// CRUD DE TUTORES
router.get("/cadastrar", (req, res) => {
    res.render("tutores/cadastrar");
});
router.post("/cadastrar", tutorControllers.criar);

router.get("/editar/:id", tutorControllers.renderizarEditar);
router.post("/editar/:id", tutorControllers.editar);

router.get("/listar", tutorControllers.listar);
router.get("/", tutorControllers.listar);

router.post("/deletar/:id", tutorControllers.deletar);

module.exports = router;