const db = require("../config/db.js");

module.exports = {
  // LOGIN
  login: async (email, senha) => {
    const sql = `SELECT * FROM tb_tutores WHERE email = ? AND senha = ?`;
    const [resultado] = await db.execute(sql, [email, senha]);
    return resultado[0] || null;
  },

  // CREATE
  criarTutor: async (nome, cpf, telefone, email, senha) => {
    const sql = `INSERT INTO tb_tutores (nome, cpf, telefone, email, senha)
                 VALUES (?, ?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [nome, cpf, telefone, email, senha]);
    return resultado.insertId;
  },

  // READ
  listarTutores: async () => {
    const sql = `SELECT * FROM tb_tutores`;
    const [linhas] = await db.execute(sql);
    return linhas;
  },

  // UPDATE
  atualizarTutor: async (id, nome, cpf, telefone, email, senha) => {
    const sql = `UPDATE tb_tutores
                 SET nome = ?, cpf = ?, telefone = ?, email = ?, senha = ?
                 WHERE id_tutor = ?`;
    const [resultado] = await db.execute(sql, [nome, cpf, telefone, email, senha, id]);
    return resultado.affectedRows;
  },

  // DELETE
  deletarTutor: async (id) => {
    const sql = `DELETE FROM tb_tutores WHERE id_tutor = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },

  // BUSCAR POR ID
  buscarPorId: async (id) => {
    const sql = `SELECT * FROM tb_tutores WHERE id_tutor = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  }
};