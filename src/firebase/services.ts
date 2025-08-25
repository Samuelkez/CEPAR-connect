import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';

// Tipos de dados
export interface Usuario {
  id?: string;
  nome: string;
  email: string;
  tipo: 'professor' | 'coordenador' | 'responsavel';
  matricula?: string;
  foto?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface Notificacao {
  id?: string;
  titulo: string;
  mensagem: string;
  tipo: 'geral' | 'urgente' | 'aviso';
  prioridade: 'alta' | 'media' | 'normal';
  destinatarios?: string[];
  data: any;
  status: 'ativo' | 'inativo';
  criadoPor: string;
  lida?: boolean;
  alunoNome?: string;
  turma?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface Aviso {
  id?: string;
  titulo: string;
  mensagem: string;
  tipo: 'geral' | 'importante' | 'urgente';
  destinatarios: string[];
  data: any;
  status: 'ativo' | 'inativo';
  criadoPor: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface Aluno {
  id?: string;
  nome: string;
  ra: string;
  turma: string;
  responsavelId: string;
  email?: string;
  foto?: string;
  status: 'ativo' | 'inativo';
  createdAt?: any;
  updatedAt?: any;
}

// Serviços de Usuários
export const usuariosService = {
  // Adicionar um novo usuário
  async adicionar(usuario: Usuario) {
    try {
      const docRef = await addDoc(collection(db, 'usuarios'), {
        ...usuario,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...usuario };
    } catch (error) {
      console.error('Erro ao adicionar usuário:', error);
      throw error;
    }
  },

  // Buscar todos os usuários
  async listar() {
    try {
      const querySnapshot = await getDocs(collection(db, 'usuarios'));
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao listar usuários:', error);
      throw error;
    }
  },

  // Buscar usuário por ID
  async buscarPorId(id: string) {
    try {
      const docRef = doc(db, 'usuarios', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Usuário não encontrado');
      }
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      throw error;
    }
  },

  // Atualizar usuário
  async atualizar(id: string, dados: Partial<Usuario>) {
    try {
      const docRef = doc(db, 'usuarios', id);
      await updateDoc(docRef, {
        ...dados,
        updatedAt: serverTimestamp()
      });
      return { id, ...dados };
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      throw error;
    }
  },

  // Excluir usuário
  async excluir(id: string) {
    try {
      await deleteDoc(doc(db, 'usuarios', id));
      return { id };
    } catch (error) {
      console.error('Erro ao excluir usuário:', error);
      throw error;
    }
  },

  // Buscar usuário por email
  async buscarPorEmail(email: string) {
    try {
      const q = query(collection(db, 'usuarios'), where('email', '==', email));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Erro ao buscar usuário por email:', error);
      throw error;
    }
  }
};

// Serviços de Notificações
export const notificacoesService = {
  // Adicionar uma nova notificação
  async adicionar(notificacao: Notificacao) {
    try {
      const docRef = await addDoc(collection(db, 'notificacoes'), {
        ...notificacao,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...notificacao };
    } catch (error) {
      console.error('Erro ao adicionar notificação:', error);
      throw error;
    }
  },

  // Buscar todas as notificações
  async listar() {
    try {
      const q = query(collection(db, 'notificacoes'), orderBy('data', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao listar notificações:', error);
      throw error;
    }
  },

  // Buscar notificações por destinatário
  async buscarPorDestinatario(destinatarioId: string) {
    try {
      const q = query(
        collection(db, 'notificacoes'), 
        where('destinatarios', 'array-contains', destinatarioId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar notificações por destinatário:', error);
      throw error;
    }
  },

  // Buscar notificações por nome e turma do aluno
  async buscarPorAluno(nome: string, turma: string) {
    try {
      const q = query(
        collection(db, 'notificacoes'), 
        where('alunoNome', '==', nome),
        where('turma', '==', turma),
        orderBy('data', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar notificações por aluno:', error);
      throw error;
    }
  },

  // Buscar notificações por criador
  async buscarPorCriador(criadorId: string) {
    try {
      const q = query(
        collection(db, 'notificacoes'),
        where('criadoPor', '==', criadorId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar notificações por criador:', error);
      throw error;
    }
  },

  // Buscar notificação por ID
  async buscarPorId(id: string) {
    try {
      const docRef = doc(db, 'notificacoes', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Notificação não encontrada');
      }
    } catch (error) {
      console.error('Erro ao buscar notificação:', error);
      throw error;
    }
  },

  // Atualizar notificação
  async atualizar(id: string, dados: Partial<Notificacao>) {
    try {
      const docRef = doc(db, 'notificacoes', id);
      await updateDoc(docRef, {
        ...dados,
        updatedAt: serverTimestamp()
      });
      return { id, ...dados };
    } catch (error) {
      console.error('Erro ao atualizar notificação:', error);
      throw error;
    }
  },

  // Excluir notificação
  async excluir(id: string) {
    try {
      await deleteDoc(doc(db, 'notificacoes', id));
      return { id };
    } catch (error) {
      console.error('Erro ao excluir notificação:', error);
      throw error;
    }
  },

  // Buscar notificações não lidas por destinatário
  async buscarNaoLidasPorDestinatario(destinatarioId: string) {
    try {
      const q = query(
        collection(db, 'notificacoes'),
        where('destinatarios', 'array-contains', destinatarioId),
        where('lida', '==', false),
        orderBy('data', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar notificações não lidas por destinatário:', error);
      throw error;
    }
  }
};

// Serviços de Avisos
export const avisosService = {
  // Adicionar um novo aviso
  async adicionar(aviso: Aviso) {
    try {
      const docRef = await addDoc(collection(db, 'avisos'), {
        ...aviso,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...aviso };
    } catch (error) {
      console.error('Erro ao adicionar aviso:', error);
      throw error;
    }
  },

  // Buscar todos os avisos
  async listar() {
    try {
      const q = query(collection(db, 'avisos'), orderBy('data', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao listar avisos:', error);
      throw error;
    }
  },

  // Buscar avisos por destinatário
  async buscarPorDestinatario(destinatarioId: string) {
    try {
      const q = query(
        collection(db, 'avisos'), 
        where('destinatarios', 'array-contains', destinatarioId),
        orderBy('data', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar avisos por destinatário:', error);
      throw error;
    }
  },

  // Buscar aviso por ID
  async buscarPorId(id: string) {
    try {
      const docRef = doc(db, 'avisos', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Aviso não encontrado');
      }
    } catch (error) {
      console.error('Erro ao buscar aviso:', error);
      throw error;
    }
  },

  // Atualizar aviso
  async atualizar(id: string, dados: Partial<Aviso>) {
    try {
      const docRef = doc(db, 'avisos', id);
      await updateDoc(docRef, {
        ...dados,
        updatedAt: serverTimestamp()
      });
      return { id, ...dados };
    } catch (error) {
      console.error('Erro ao atualizar aviso:', error);
      throw error;
    }
  },

  // Excluir aviso
  async excluir(id: string) {
    try {
      await deleteDoc(doc(db, 'avisos', id));
      return { id };
    } catch (error) {
      console.error('Erro ao excluir aviso:', error);
      throw error;
    }
  }
};

// Serviços de Alunos
export const alunosService = {
  // Adicionar um novo aluno
  async adicionar(aluno: Aluno) {
    try {
      const docRef = await addDoc(collection(db, 'alunos'), {
        ...aluno,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...aluno };
    } catch (error) {
      console.error('Erro ao adicionar aluno:', error);
      throw error;
    }
  },

  // Buscar todos os alunos
  async listar() {
    try {
      const q = query(collection(db, 'alunos'), orderBy('nome'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao listar alunos:', error);
      throw error;
    }
  },

  // Buscar aluno por ID
  async buscarPorId(id: string) {
    try {
      const docRef = doc(db, 'alunos', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Aluno não encontrado');
      }
    } catch (error) {
      console.error('Erro ao buscar aluno:', error);
      throw error;
    }
  },

  // Buscar alunos por responsável
  async buscarPorResponsavel(responsavelId: string) {
    try {
      const q = query(
        collection(db, 'alunos'),
        where('responsavelId', '==', responsavelId),
        orderBy('nome')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar alunos do responsável:', error);
      throw error;
    }
  },

  // Atualizar aluno
  async atualizar(id: string, dados: Partial<Aluno>) {
    try {
      const docRef = doc(db, 'alunos', id);
      await updateDoc(docRef, {
        ...dados,
        updatedAt: serverTimestamp()
      });
      return { id, ...dados };
    } catch (error) {
      console.error('Erro ao atualizar aluno:', error);
      throw error;
    }
  },

  // Excluir aluno
  async excluir(id: string) {
    try {
      await deleteDoc(doc(db, 'alunos', id));
      return { id };
    } catch (error) {
      console.error('Erro ao excluir aluno:', error);
      throw error;
    }
  },

  // Buscar aluno por RA
  async buscarPorRA(ra: string): Promise<Aluno | null> {
    try {
      const q = query(collection(db, 'alunos'), where('ra', '==', ra));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Aluno;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Erro ao buscar aluno por RA:', error);
      throw error;
    }
  },

  // Buscar aluno por nome e turma
  async buscarPorNomeETurma(nome: string, turma: string): Promise<Aluno | null> {
    try {
      const q = query(
        collection(db, 'alunos'),
        where('nome', '==', nome),
        where('turma', '==', turma)
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Aluno;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Erro ao buscar aluno por nome e turma:', error);
      throw error;
    }
  }
}; 