const db = require("../config/db.js");

module.exports = {
  // CREATE
  criarPet: async (nome, especie, raca, idade, id_tutor) => {
    const sql = `INSERT INTO tb_pets (nome, especie, raca, idade, id_tutor)
                 VALUES (?, ?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [nome, especie, raca, idade, id_tutor]);
    return resultado.insertId;
  },

  // READ (Traz também o nome e o CPF do tutor)
  listarPets: async () => {
    const sql = `SELECT p.*, t.nome AS nome_tutor, t.cpf AS cpf_tutor
                 FROM tb_pets p
                 INNER JOIN tb_tutores t ON p.id_tutor = t.id_tutor`;
    const [linhas] = await db.execute(sql);
    return linhas;
  },

  // UPDATE
  atualizarPet: async (id, nome, especie, raca, idade, id_tutor) => {
    const sql = `UPDATE tb_pets
                 SET nome = ?, especie = ?, raca = ?, idade = ?, id_tutor = ?
                 WHERE id_pet = ?`;
    const [resultado] = await db.execute(sql, [nome, especie, raca, idade, id_tutor, id]);
    return resultado.affectedRows;
  },

  // DELETE
  deletarPet: async (id) => {
    const sql = `DELETE FROM tb_pets WHERE id_pet = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },

  // BUSCAR POR ID
  buscarPorId: async (id) => {
    const sql = `SELECT * FROM tb_pets WHERE id_pet = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  }
};