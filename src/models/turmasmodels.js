// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todas as turmas do banco
// ============================================================
async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM turmas ORDER BY idt'
  );
  
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca uma turma específica pelo ID
// ============================================================
async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM turmas WHERE idt = $1',
    [id]
  );
  
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere uma nova turma no banco
// ============================================================
async function criar(dados) {
  const { nomet, qtalunos, cursosid } = dados;
  
  const sql = `
    INSERT INTO turmas (nomet, qtalunos, cursosid)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [
    nomet,
    qtalunos,
    cursosid
  ]);
  
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza os dados de uma turma
// ============================================================
async function atualizar(id, dados) {
  const { nomet, qtalunos, cursosid } = dados;
  
  const sql = `
    UPDATE turmas
    SET nomet = $1,
        qtalunos = $2,
        cursosid = $3
    WHERE idt = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql, [
    nomet,
    qtalunos,
    cursosid,
    id
  ]);
  
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove uma turma do banco
// ============================================================
async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM turmas WHERE idt = $1',
    [id]
  );
  
  return result.rowCount > 0;
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar
};