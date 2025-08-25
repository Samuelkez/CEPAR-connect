const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function removerAntigosAlunos() {
  const alunosRef = db.collection('alunos');
  const snapshot = await alunosRef.get();
  let removidos = 0;
  for (const doc of snapshot.docs) {
    // Remove documentos cujo ID não é composto apenas por números (não é um RA)
    if (!/^\d+$/.test(doc.id)) {
      await doc.ref.delete();
      console.log(`Documento removido: ${doc.id}`);
      removidos++;
    }
  }
  console.log(`Remoção concluída! Total de documentos removidos: ${removidos}`);
  process.exit();
}

removerAntigosAlunos(); 