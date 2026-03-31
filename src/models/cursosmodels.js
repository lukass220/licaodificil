// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os cursos do banco
// ============================================================
async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM cursos ORDER BY idc'
  );
  
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um curso específico pelo ID
// ============================================================
async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM cursos WHERE idc = $1',
    [id]
  );
  
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo curso no banco
// ============================================================
async function criar(dados) {
  const { nomec, data_abertura, coordenador } = dados;
  
  const sql = `
    INSERT INTO cursos (nomec, data_abertura, coordenador)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [
    nomec,
    data_abertura,
    coordenador
  ]);
  
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza os dados de um curso
// ============================================================
async function atualizar(id, dados) {
  const { nomec, data_abertura, coordenador } = dados;
  
  const sql = `
    UPDATE cursos
    SET nomec = $1,
        data_abertura = $2,
        coordenador = $3
    WHERE idc = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql, [
    nomec,
    data_abertura,
    coordenador,
    id
  ]);
  
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um curso do banco
// ============================================================
async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM cursos WHERE idc = $1',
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