// Importar as funções do Model
const TurmaModel = require('../models/turmasmodels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /turmas
// ============================================================
async function listarTodos(req, res) {
  try {
    const turmas = await TurmaModel.listarTodos();
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar turmas', 
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /turmas/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }

    const turma = await TurmaModel.buscarPorId(id);

    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({ 
        mensagem: `Turma ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar turma',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /turmas
// ============================================================
async function criar(req, res) {
  try {
    const { nomet, qtalunos, cursosid } = req.body;

    // Validações básicas
    if (!nomet || qtalunos === undefined || !cursosid) {
      return res.status(400).json({ 
        mensagem: 'nomet, qtalunos e cursosid são obrigatórios' 
      });
    }

    const novaTurma = await TurmaModel.criar({ 
      nomet, 
      qtalunos, 
      cursosid 
    });

    res.status(201).json(novaTurma);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar turma',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /turmas/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomet, qtalunos, cursosid } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }

    if (!nomet || qtalunos === undefined || !cursosid) {
      return res.status(400).json({ 
        mensagem: 'nomet, qtalunos e cursosid são obrigatórios' 
      });
    }

    const turmaAtualizada = await TurmaModel.atualizar(id, { 
      nomet, 
      qtalunos, 
      cursosid 
    });

    if (turmaAtualizada) {
      res.status(200).json(turmaAtualizada);
    } else {
      res.status(404).json({ 
        mensagem: `Turma ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar turma',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /turmas/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }

    const deletado = await TurmaModel.deletar(id);

    if (deletado) {
      res.status(200).json({ 
        mensagem: `Turma ${id} removida com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Turma ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar turma',
      erro: erro.message 
    });
  }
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