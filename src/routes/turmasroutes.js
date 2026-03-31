// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const TurmaController = require('../controller/turmascontrollers');

// ============================================================
// DEFINIÇÃO DAS ROTAS PARA TURMAS
// ============================================================

// GET /turmas - Listar todas as turmas
router.get('/', TurmaController.listarTodos);

// GET /turmas/:id - Buscar turma específica por ID
router.get('/:id', TurmaController.buscarPorId);

// POST /turmas - Criar nova turma
router.post('/', TurmaController.criar);

// PUT /turmas/:id - Atualizar turma completa
router.put('/:id', TurmaController.atualizar);

// DELETE /turmas/:id - Deletar turma
router.delete('/:id', TurmaController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;