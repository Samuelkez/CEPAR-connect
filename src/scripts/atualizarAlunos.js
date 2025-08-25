const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');
const dadosAlunos = require('../../alunos_firebase.json');

// Inicializa o Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function atualizarAlunos() {
  try {
    // Referência para a coleção de alunos
    const alunosRef = db.collection('alunos');
    
    // Buscar todos os alunos existentes
    const alunosExistentes = await alunosRef.get();
    
    // Deletar todos os alunos existentes
    console.log('Deletando alunos existentes...');
    const deletePromises = alunosExistentes.docs.map(doc => doc.ref.delete());
    await Promise.all(deletePromises);
    
    // Adicionar os novos alunos
    console.log('Adicionando novos alunos...');
    const addPromises = dadosAlunos.alunos.map(aluno => 
      alunosRef.add({
        ...aluno,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      })
    );
    
    await Promise.all(addPromises);
    console.log('Atualização concluída com sucesso!');
    
  } catch (error) {
    console.error('Erro ao atualizar alunos:', error);
    throw error;
  } finally {
    // Encerrar a conexão com o Firebase
    admin.app().delete();
  }
}

// Executar a atualização
atualizarAlunos(); 