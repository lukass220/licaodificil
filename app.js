require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// ============================================================
// ROTAS
// ============================================================

// Alunos
const alunoRoutes = require('./src/routes/alunosroutes');
app.use('/alunos', alunoRoutes);

// Cursos
const cursoRoutes = require('./src/routes/cursosroutes');
app.use('/cursos', cursoRoutes);

// Turmas
const turmaRoutes = require('./src/routes/turmasroutes');
app.use('/turmas', turmaRoutes);

// ============================================================
// ROTA RAIZ
// ============================================================

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API Escolar com PostgreSQL',
    versao: '1.0',
    ambiente: process.env.NODE_ENV || 'development',
    banco: 'PostgreSQL',
    endpoints: {
      alunos: '/alunos',
      cursos: '/cursos',
      turmas: '/turmas'
    }
  });
});

// ============================================================
// INICIAR SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log('='.repeat(70));
  console.log('🚀 Servidor rodando com sucesso!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('');
  console.log('📌 Endpoints disponíveis:');
  console.log('      Alunos: /alunos');
  console.log('      Cursos: /cursos');
  console.log('      Turmas: /turmas');
  console.log('='.repeat(70));
});