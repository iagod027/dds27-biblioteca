const db = require("../config/db.js");

module.exports = {
  // CREATE
  criarAgendamento: async (servico, data_agendamento, horario, status, id_pet) => {
    const sql = `INSERT INTO tb_agendamentos (servico, data_agendamento, horario, status, id_pet)
                 VALUES (?, ?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [servico, data_agendamento, horario, status, id_pet]);
    return resultado.insertId;
  },

  // READ (Traz o pet e o tutor responsável)
  listarAgendamentos: async () => {
    const sql = `SELECT a.*, p.nome AS nome_pet, p.especie, t.nome AS nome_tutor, t.cpf AS cpf_tutor
                 FROM tb_agendamentos a
                 INNER JOIN tb_pets p ON a.id_pet = p.id_pet
                 INNER JOIN tb_tutores t ON p.id_tutor = t.id_tutor
                 ORDER BY a.data_agendamento ASC, a.horario ASC`;
    const [linhas] = await db.execute(sql);
    return linhas;
  },

  // UPDATE
  atualizarAgendamento: async (id, servico, data_agendamento, horario, status, id_pet) => {
    const sql = `UPDATE tb_agendamentos
                 SET servico = ?, data_agendamento = ?, horario = ?, status = ?, id_pet = ?
                 WHERE id_agendamento = ?`;
    const [resultado] = await db.execute(sql, [servico, data_agendamento, horario, status, id_pet, id]);
    return resultado.affectedRows;
  },

  // DELETE
  deletarAgendamento: async (id) => {
    const sql = `DELETE FROM tb_agendamentos WHERE id_agendamento = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },

  // BUSCAR POR ID
  buscarPorId: async (id) => {
    const sql = `SELECT * FROM tb_agendamentos WHERE id_agendamento = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  }
};