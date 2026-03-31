// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os alunos do banco
// ============================================================
async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM alunos ORDER BY rm'
  );
  
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um aluno específico pelo RM
// ============================================================
async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM alunos WHERE rm = $1',
    [id]
  );
  
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo aluno no banco
// ============================================================
async function criar(dados) {
  const { RM, nome, email, telefone, idade, RG, turma_id } = dados;
  
  const sql = `
    INSERT INTO alunos (rm, nome, email, telefone, idade, rg, turma_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [
    RM,
    nome,
    email,
    telefone,
    idade,
    RG,
    turma_id
  ]);
  
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza os dados de um aluno
// ============================================================
async function atualizar(id, dados) {
  const { RM, nome, email, telefone, idade, RG, turma_id } = dados;
  
  const sql = `
    UPDATE alunos
    SET rm = $1,
        nome = $2,
        email = $3,
        telefone = $4,
        idade = $5,
        rg = $6,
        turma_id = $7
    WHERE rm = $8
    RETURNING *
  `;
  
  const result = await pool.query(sql, [
    RM,
    nome,
    email,
    telefone,
    idade,
    RG,
    turma_id,
    id
  ]);
  
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um aluno do banco
// ============================================================
async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM alunos WHERE rm = $1',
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