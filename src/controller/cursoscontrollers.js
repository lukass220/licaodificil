// Importar as funções do Model
const CursoModel = require('../models/cursosmodels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /cursos
// ============================================================
async function listarTodos(req, res) {
  try {
    const cursos = await CursoModel.listarTodos();
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar cursos', 
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /cursos/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const curso = await CursoModel.buscarPorId(id);
    
    if (curso) {
      res.status(200).json(curso);
    } else {
      res.status(404).json({ 
        mensagem: `Curso ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar curso',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /cursos
// ============================================================
async function criar(req, res) {
  try {
    const { nomec, data_abertura, coordenador } = req.body;
    
    // Validações básicas
    if (!nomec || !data_abertura || !coordenador) {
      return res.status(400).json({ 
        mensagem: 'nomec, data_abertura e coordenador são obrigatórios' 
      });
    }
    
    const novoCurso = await CursoModel.criar({ 
      nomec, 
      data_abertura, 
      coordenador 
    });
    
    res.status(201).json(novoCurso);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar curso',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /cursos/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomec, data_abertura, coordenador } = req.body;
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!nomec || !data_abertura || !coordenador) {
      return res.status(400).json({ 
        mensagem: 'nomec, data_abertura e coordenador são obrigatórios' 
      });
    }
    
    const cursoAtualizado = await CursoModel.atualizar(id, { 
      nomec, 
      data_abertura, 
      coordenador 
    });
    
    if (cursoAtualizado) {
      res.status(200).json(cursoAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `Curso ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar curso',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /cursos/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const deletado = await CursoModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Curso ${id} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Curso ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar curso',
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