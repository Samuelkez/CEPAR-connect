import { db } from '../firebase/config';
import { collection, getDocs, deleteDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import dadosAlunos from '../../alunos_firebase.json';

async function atualizarAlunos() {
  try {
    // Referência para a coleção de alunos
    const alunosRef = collection(db, 'alunos');
    
    // Buscar todos os alunos existentes
    const alunosExistentes = await getDocs(alunosRef);
    
    // Deletar todos os alunos existentes
    console.log('Deletando alunos existentes...');
    const deletePromises = alunosExistentes.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
    
    // Adicionar os novos alunos
    console.log('Adicionando novos alunos...');
    const addPromises = dadosAlunos.alunos.map(aluno => 
      addDoc(alunosRef, {
        ...aluno,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    );
    
    await Promise.all(addPromises);
    console.log('Atualização concluída com sucesso!');
    
  } catch (error) {
    console.error('Erro ao atualizar alunos:', error);
    throw error;
  }
}

// Executar a atualização
atualizarAlunos(); 