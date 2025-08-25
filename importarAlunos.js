const admin = require('firebase-admin');
const alunosData = require('./alunos_completos.json');

// Caminho para o seu arquivo de credenciais do Firebase
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function importarAlunos() {
  const alunos = alunosData.alunos;
  for (const aluno of alunos) {
    if (!aluno.ra || aluno.ra.trim() === '' || aluno.ra === '--') {
      console.warn(`Aluno ignorado por RA vazio ou inválido: ${aluno.nome}`);
      continue;
    }
    if (!aluno.nome || aluno.nome.trim() === '' || aluno.nome === '--') {
      console.warn(`Aluno ignorado por nome vazio ou inválido: ${aluno.ra}`);
      continue;
    }
    try {
      await db.collection('alunos').doc(aluno.ra).set({
        nome: aluno.nome,
        ra: aluno.ra,
        turma: aluno.turma || '',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: false }); // merge: false sobrescreve tudo
      console.log(`Aluno ${aluno.nome} (RA: ${aluno.ra}) importado/atualizado com sucesso!`);
    } catch (error) {
      console.error(`Erro ao importar aluno ${aluno.nome} (RA: ${aluno.ra}):`, error);
    }
  }
  console.log('Importação finalizada!');
  process.exit();
}

importarAlunos(); 