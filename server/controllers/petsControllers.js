const petsModels = require("../models/petsModels.js");
const tutorModels = require("../models/tutorModels.js");

module.exports = {
  // MOSTRAR PÁGINA DE CADASTRO (envia a lista de tutores para o <select>)
  renderizarCadastrar: async (req, res) => {
    try {
      const listaTutores = await tutorModels.listarTutores();
      res.render("pets/cadastrar", { listaTutores });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao carregar formulário de pet" });
    }
  },

  // CREATE
  criar: async (req, res) => {
    try {
      const { nome, especie, raca, idade, id_tutor } = req.body;
      await petsModels.criarPet(nome, especie, raca, idade, id_tutor);
      res.redirect("/pets");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao cadastrar o pet" });
    }
  },

  // READ
  listar: async (req, res) => {
    try {
      const listaPets = await petsModels.listarPets();
      res.render("pets/listar", { listaPets });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao listar os pets" });
    }
  },

  // DELETE
  deletar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      await petsModels.deletarPet(idDaUrl);
      res.redirect("/pets");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao excluir o pet" });
    }
  },

  // MOSTRAR PÁGINA DE EDIÇÃO
  renderizarEditar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      const petEditado = await petsModels.buscarPorId(idDaUrl);
      const listaTutores = await tutorModels.listarTutores();
      res.render("pets/editar", { petEditado, listaTutores });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao buscar o pet" });
    }
  },

  // UPDATE
  editar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      const { nome, especie, raca, idade, id_tutor } = req.body;
      await petsModels.atualizarPet(idDaUrl, nome, especie, raca, idade, id_tutor);
      res.redirect("/pets");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao editar o pet" });
    }
  }
};