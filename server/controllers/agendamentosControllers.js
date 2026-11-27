const agendamentosModels = require("../models/agendamentosModels.js");
const petsModels = require("../models/petsModels.js");

module.exports = {
  // MOSTRAR PÁGINA DE CADASTRO (envia a lista de pets com seus tutores)
  renderizarCadastrar: async (req, res) => {
    try {
      const listaPets = await petsModels.listarPets();
      res.render("agendamentos/cadastrar", { listaPets });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao carregar formulário de agendamento" });
    }
  },

  // CREATE
  criar: async (req, res) => {
    try {
      const { servico, data_agendamento, horario, status, id_pet } = req.body;
      await agendamentosModels.criarAgendamento(servico, data_agendamento, horario, status, id_pet);
      res.redirect("/agendamentos");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao criar o agendamento" });
    }
  },

  // READ
  listar: async (req, res) => {
    try {
      const listaAgendamentos = await agendamentosModels.listarAgendamentos();
      res.render("agendamentos/listar", { listaAgendamentos });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao listar os agendamentos" });
    }
  },

  // DELETE
  deletar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      await agendamentosModels.deletarAgendamento(idDaUrl);
      res.redirect("/agendamentos");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao excluir o agendamento" });
    }
  },

  // MOSTRAR PÁGINA DE EDIÇÃO
  renderizarEditar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      const agendamentoEditado = await agendamentosModels.buscarPorId(idDaUrl);
      const listaPets = await petsModels.listarPets();
      res.render("agendamentos/editar", { agendamentoEditado, listaPets });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao buscar o agendamento" });
    }
  },

  // UPDATE
  editar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      const { servico, data_agendamento, horario, status, id_pet } = req.body;
      await agendamentosModels.atualizarAgendamento(idDaUrl, servico, data_agendamento, horario, status, id_pet);
      res.redirect("/agendamentos");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao editar o agendamento" });
    }
  }
};