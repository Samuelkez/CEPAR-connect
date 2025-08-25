import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
// import dadosAlunos from '../alunos_completos.json';
const dadosAlunos = require('../alunos_completos.json');

interface AlunoJSON {
  RA: string;
  Nome: string;
  Turma: string;
  Email?: string;
}

async function importarAlunos() {
  try {
    console.log('Iniciando importação dos alunos...');
    
    // Filtra apenas os arrays válidos
    const alunosArrays = Object.values(dadosAlunos).filter(item => Array.isArray(item));
    const alunosArray = alunosArrays.flat();

    for (const aluno of alunosArray) {
      if (
        typeof aluno === 'object' &&
        aluno !== null &&
        'Nome' in aluno &&
        'RA' in aluno &&
        'Turma' in aluno
      ) {
        const email = 'Email' in aluno && aluno.Email ? aluno.Email : '';
        const alunoData = {
          nome: aluno.Nome,
          ra: aluno.RA,
          turma: aluno.Turma,
          email,
          status: 'ativo',
          responsavelId: '', // Será atualizado posteriormente
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };

        await addDoc(collection(db, 'alunos'), alunoData);
        console.log(`Aluno ${aluno.Nome} importado com sucesso!`);
      }
    }

    console.log('Importação concluída com sucesso!');
  } catch (error) {
    console.error('Erro durante a importação:', error);
  }
}

// Executar a importação
importarAlunos(); 