const tutorModels = require("../models/tutorModels.js");

module.exports = {
  // LOGIN
  login: async (req, res) => {
    try {
      const { email, senha } = req.body;
      const tutorLogado = await tutorModels.login(email, senha);

      if (!tutorLogado) {
        return res.render("erro", { erro: "Email ou senha incorretos", mensagem: "Credenciais inválidas" });
      }

      req.session.usuario = tutorLogado;

      req.session.save((erro) => {
        if (erro) {
          return res.render("erro", { erro, mensagem: "Erro ao criar sessão" });
        }
        return res.redirect("/pets");
      });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao logar" });
    }
  },

  // CREATE
  criar: async (req, res) => {
    try {
      const { nome, cpf, telefone, email, senha } = req.body;
      await tutorModels.criarTutor(nome, cpf, telefone, email, senha);
      res.redirect("/tutores");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao cadastrar o tutor (verifique se o CPF ou Email já existe)" });
    }
  },

  // READ
  listar: async (req, res) => {
    try {
      const listaTutores = await tutorModels.listarTutores();
      res.render("tutores/listar", { listaTutores });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao listar os tutores" });
    }
  },

  // DELETE
  deletar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      await tutorModels.deletarTutor(idDaUrl);
      res.redirect("/tutores");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Não é possível excluir este tutor, pois ele possui pets cadastrados." });
    }
  },

  // RENDERIZAR EDITAR
  renderizarEditar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      const tutorEditado = await tutorModels.buscarPorId(idDaUrl);
      res.render("tutores/editar", { tutorEditado });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao buscar o tutor" });
    }
  },

  // UPDATE
  editar: async (req, res) => {
    try {
      const idDaUrl = req.params.id;
      const { nome, cpf, telefone, email, senha } = req.body;
      await tutorModels.atualizarTutor(idDaUrl, nome, cpf, telefone, email, senha);
      res.redirect("/tutores");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao editar o tutor" });
    }
  }
};