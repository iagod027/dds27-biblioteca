const express = require("express");
const router = express.Router();
const petsControllers = require("../controllers/petsControllers.js");

// CRUD DE PETS
router.get("/cadastrar", petsControllers.renderizarCadastrar);
router.post("/cadastrar", petsControllers.criar);

router.get("/editar/:id", petsControllers.renderizarEditar);
router.post("/editar/:id", petsControllers.editar);

router.get("/listar", petsControllers.listar);
router.get("/", petsControllers.listar);

router.post("/deletar/:id", petsControllers.deletar);

module.exports = router;