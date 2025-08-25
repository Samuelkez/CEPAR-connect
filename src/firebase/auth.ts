import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { validateAccess } from '../config/accessConfig';

export interface AuthUser {
  id: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  tipo: string;
}

export const buscarEmailPorRA = async (ra: string): Promise<string> => {
  const usuariosRef = collection(db, 'usuarios');
  const q = query(usuariosRef, where('ra', '==', ra));
  const querySnapshot = await getDocs(q);
  
  if (querySnapshot.empty) {
    throw new Error('RA não encontrado');
  }
  
  return querySnapshot.docs[0].data().email;
};

export const loginUsuario = async (emailOrRA: string, password: string): Promise<AuthUser> => {
  let email = emailOrRA;
  
  // Se não for um email válido, assume que é um RA
  if (!emailOrRA.includes('@')) {
    try {
      email = await buscarEmailPorRA(emailOrRA);
    } catch (error) {
      throw new Error('RA ou senha inválidos');
    }
  }

  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const userDoc = await getDoc(doc(db, 'usuarios', userCredential.user.uid));
  
  if (!userDoc.exists()) {
    throw new Error('Usuário não encontrado');
  }

  return {
    id: userCredential.user.uid,
    email: userCredential.user.email,
    displayName: userCredential.user.displayName,
    photoURL: userCredential.user.photoURL,
    tipo: userDoc.data().tipo
  };
};

export const registrarUsuario = async (
  email: string, 
  password: string, 
  displayName: string,
  tipo: string,
  matricula?: string
): Promise<AuthUser> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  
  await setDoc(doc(db, 'usuarios', userCredential.user.uid), {
    email,
    displayName,
    tipo,
    matricula,
    createdAt: new Date()
  });

  // Se for professor, criar documento na coleção professores
  if (tipo === 'professor' && matricula) {
    await setDoc(doc(db, 'professores', userCredential.user.uid), {
      nome: displayName,
      email,
      matricula,
      createdAt: new Date()
    });
  }

  return {
    id: userCredential.user.uid,
    email: userCredential.user.email,
    displayName: userCredential.user.displayName,
    photoURL: userCredential.user.photoURL,
    tipo
  };
};

export const logoutUsuario = async (): Promise<void> => {
  await signOut(auth);
};

export const redefinirSenha = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};

export const observarAuthState = (callback: (user: AuthUser | null) => void): (() => void) => {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      const userDoc = await getDoc(doc(db, 'usuarios', firebaseUser.uid));
      
      if (userDoc.exists()) {
        callback({
          id: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          tipo: userDoc.data().tipo
        });
      } else {
        callback(null);
      }
    } else {
      callback(null);
    }
  });
}; 