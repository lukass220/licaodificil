// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const CursoController = require('../controller/cursoscontrollers');

// ============================================================
// DEFINIÇÃO DAS ROTAS PARA CURSOS
// ============================================================

// GET /cursos - Listar todos os cursos
router.get('/', CursoController.listarTodos);

// GET /cursos/:id - Buscar curso específico por ID
router.get('/:id', CursoController.buscarPorId);

// POST /cursos - Criar novo curso
router.post('/', CursoController.criar);

// PUT /cursos/:id - Atualizar curso completo
router.put('/:id', CursoController.atualizar);

// DELETE /cursos/:id - Deletar curso
router.delete('/:id', CursoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;