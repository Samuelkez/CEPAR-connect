import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
} from '@ionic/react';
import { add, create, trash } from 'ionicons/icons';
import './styles.css';

interface Justificativa {
  id: string;
  aluno: string;
  motivo: string;
  data: string;
  status: 'Aprovada' | 'Pendente' | 'Rejeitada';
}

const GerenciarJustificativas: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingJustificativa, setEditingJustificativa] = useState<Justificativa | null>(null);
  const [aluno, setAluno] = useState('');
  const [motivo, setMotivo] = useState('');
  const [data, setData] = useState('');
  const [status, setStatus] = useState<'Aprovada' | 'Pendente' | 'Rejeitada'>('Pendente');

  // Dados de exemplo
  const [justificativas, setJustificativas] = useState<Justificativa[]>([
    {
      id: '1',
      aluno: 'João Silva',
      motivo: 'Consulta médica',
      data: '2024-03-20',
      status: 'Aprovada',
    },
    {
      id: '2',
      aluno: 'Maria Souza',
      motivo: 'Viagem familiar',
      data: '2024-03-22',
      status: 'Pendente',
    },
  ]);

  const editarJustificativa = (justificativa: Justificativa) => {
    setEditingJustificativa(justificativa);
    setAluno(justificativa.aluno);
    setMotivo(justificativa.motivo);
    setData(justificativa.data);
    setStatus(justificativa.status);
    setShowModal(true);
  };

  const excluirJustificativa = (id: string) => {
    setJustificativas(justificativas.filter(j => j.id !== id));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/coordenador/dashboard" />
          </IonButtons>
          <IonTitle>Gerenciar Justificativas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          {justificativas.map(justificativa => (
            <IonCard key={justificativa.id} style={{ marginTop: 16 }}>
              <IonCardHeader style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <IonCardTitle style={{ fontSize: 18 }}>{justificativa.aluno}</IonCardTitle>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <IonButton fill="clear" color="medium" size="small" onClick={() => editarJustificativa(justificativa)}><IonIcon icon={create} /></IonButton>
                  <IonButton fill="clear" color="danger" size="small" onClick={() => excluirJustificativa(justificativa.id)}><IonIcon icon={trash} /></IonButton>
                </div>
              </IonCardHeader>
              <IonCardContent>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span><b>Motivo:</b> {justificativa.motivo}</span>
                  <span><b>Data:</b> {new Date(justificativa.data).toLocaleDateString('pt-BR')}</span>
                  <span><b>Status:</b> {justificativa.status}</span>
                </div>
              </IonCardContent>
            </IonCard>
          ))}
        </div>
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default GerenciarJustificativas;
