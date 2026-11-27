const express = require("express");
const router = express.Router();
const agendamentosControllers = require("../controllers/agendamentosControllers.js");

// CRUD DE AGENDAMENTOS
router.get("/cadastrar", agendamentosControllers.renderizarCadastrar);
router.post("/cadastrar", agendamentosControllers.criar);

router.get("/editar/:id", agendamentosControllers.renderizarEditar);
router.post("/editar/:id", agendamentosControllers.editar);

router.get("/listar", agendamentosControllers.listar);
router.get("/", agendamentosControllers.listar);

router.post("/deletar/:id", agendamentosControllers.deletar);

module.exports = router;