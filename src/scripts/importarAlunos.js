const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');
const dadosAlunos = require('../../DADOS RA - ALUNOS CEPAR.json');

// Inicializa o Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function importarAlunos() {
  try {
    // Para cada turma no arquivo
    for (const [turma, alunos] of Object.entries(dadosAlunos)) {
      console.log(`Importando alunos da turma ${turma}...`);
      
      // Para cada aluno na turma
      for (const aluno of alunos) {
        // Pega o nome do responsável e o RA do aluno
        const [responsavel, ra] = Object.entries(aluno)[0];
        
        // Cria o documento do aluno
        await db.collection('alunos').add({
          nome: ra,
          ra: ra,
          turma: turma,
          responsavel: responsavel,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        
        console.log(`Aluno ${ra} importado com sucesso!`);
      }
    }
    
    console.log('Importação concluída com sucesso!');
  } catch (error) {
    console.error('Erro durante a importação:', error);
  }
}

importarAlunos(); 