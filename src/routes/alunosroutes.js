// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const AlunoController = require('../controller/alunoscontrollers');

// ============================================================
// DEFINIÇÃO DAS ROTAS PARA ALUNOS
// ============================================================

// GET /alunos - Listar todos os alunos
router.get('/', AlunoController.listarTodos);

// GET /alunos/:id - Buscar aluno específico por ID (RM)
router.get('/:id', AlunoController.buscarPorId);

// POST /alunos - Criar novo aluno
router.post('/', AlunoController.criar);

// PUT /alunos/:id - Atualizar aluno completo
router.put('/:id', AlunoController.atualizar);

// DELETE /alunos/:id - Deletar aluno
router.delete('/:id', AlunoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;