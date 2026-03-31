// Importar as funções do Model
const AlunoModel = require('../models/alunosmodels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /alunos
// ============================================================
async function listarTodos(req, res) {
  try {
    const alunos = await AlunoModel.listarTodos();
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar alunos', 
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /alunos/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const aluno = await AlunoModel.buscarPorId(id);
    
    if (aluno) {
      res.status(200).json(aluno);
    } else {
      res.status(404).json({ 
        mensagem: `Aluno ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar aluno',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /alunos
// ============================================================
async function criar(req, res) {
  try {
    const { RM, nome, email, telefone, idade, RG, turma_id } = req.body;
    
    // Validações básicas
    if (!RM || !nome || !email || !telefone || !idade || !RG || !turma_id) {
      return res.status(400).json({ 
        mensagem: 'RM, nome, email, telefone, idade, RG e turma_id são obrigatórios' 
      });
    }
    
    const novoAluno = await AlunoModel.criar({ 
      RM, 
      nome, 
      email, 
      telefone,
      idade, 
      RG, 
      turma_id 
    });
    
    res.status(201).json(novoAluno);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar aluno',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /alunos/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { RM, nome, email, telefone, idade, RG, turma_id } = req.body;
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!RM || !nome || !email || !telefone || !idade || !RG || !turma_id) {
      return res.status(400).json({ 
        mensagem: 'RM, nome, email, telefone, idade, RG e turma_id são obrigatórios' 
      });
    }
    
    const alunoAtualizado = await AlunoModel.atualizar(id, { 
      RM, 
      nome, 
      email, 
      telefone,
      idade, 
      RG, 
      turma_id 
    });
    
    if (alunoAtualizado) {
      res.status(200).json(alunoAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `Aluno ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar aluno',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /alunos/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const deletado = await AlunoModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Aluno ${id} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Aluno ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar aluno',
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