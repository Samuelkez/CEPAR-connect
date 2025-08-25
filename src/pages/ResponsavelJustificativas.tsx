import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonIcon,
  IonButton,
  IonFab,
  IonFabButton,
  IonModal,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonDatetime,
  IonSelect,
  IonSelectOption,
  IonList,
  IonBadge,
  IonButtons,
  IonBackButton
} from '@ionic/react';
import { 
  addOutline, 
  closeOutline,
  documentTextOutline,
  timeOutline,
  checkmarkCircleOutline,
  alertCircleOutline
} from 'ionicons/icons';

const justificativasMock = [
  {
    id: 1,
    data: '24/03/2024',
    motivo: 'Consulta médica',
    status: 'aprovada',
    observacao: 'Apresentação de atestado médico',
    aluno: 'João Silva'
  },
  {
    id: 2,
    data: '23/03/2024',
    motivo: 'Problemas de saúde',
    status: 'pendente',
    observacao: 'Aguardando documentação',
    aluno: 'João Silva'
  },
  {
    id: 3,
    data: '22/03/2024',
    motivo: 'Compromisso familiar',
    status: 'reprovada',
    observacao: 'Documentação insuficiente',
    aluno: 'João Silva'
  }
];

const ResponsavelJustificativas: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [novaJustificativa, setNovaJustificativa] = useState({
    data: '',
    motivo: '',
    observacao: '',
    aluno: 'João Silva' // Mock do aluno selecionado
  });

  const handleSubmit = () => {
    // Aqui você implementaria a lógica para salvar a justificativa
    console.log('Nova justificativa:', novaJustificativa);
    setShowModal(false);
    setNovaJustificativa({
      data: '',
      motivo: '',
      observacao: '',
      aluno: 'João Silva'
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/responsavel/dashboard" />
          </IonButtons>
          <IonTitle>Justificativas de Faltas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {justificativasMock.map(justificativa => (
          <IonCard key={justificativa.id} style={{ marginBottom: 16 }}>
            <IonCardHeader>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <IonIcon 
                  icon={documentTextOutline} 
                  style={{ 
                    fontSize: 24,
                    color: '#2196F3',
                    background: '#2196F320',
                    padding: 8,
                    borderRadius: 8
                  }} 
                />
                <div style={{ flex: 1 }}>
                  <IonCardSubtitle style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 8,
                    color: '#666',
                    fontSize: 14
                  }}>
                    <IonIcon icon={timeOutline} style={{ fontSize: 16 }} />
                    {justificativa.data}
                  </IonCardSubtitle>
                </div>
                <IonBadge 
                  color={
                    justificativa.status === 'aprovada' ? 'success' :
                    justificativa.status === 'pendente' ? 'warning' : 'danger'
                  }
                  style={{ fontSize: 12 }}
                >
                  {justificativa.status === 'aprovada' ? 'Aprovada' :
                   justificativa.status === 'pendente' ? 'Pendente' : 'Reprovada'}
                </IonBadge>
              </div>
            </IonCardHeader>
            <IonCardContent>
              <h2 style={{ margin: '0 0 8px 0', fontSize: 18 }}>{justificativa.motivo}</h2>
              <p style={{ margin: '0 0 8px 0', color: '#666' }}>{justificativa.observacao}</p>
              <p style={{ margin: 0, color: '#666', fontSize: 14 }}>Aluno: {justificativa.aluno}</p>
            </IonCardContent>
          </IonCard>
        ))}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={addOutline} style={{ color: 'white' }} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Nova Justificativa</IonTitle>
              <IonButton slot="end" fill="clear" onClick={() => setShowModal(false)}>
                <IonIcon icon={closeOutline} />
              </IonButton>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonList>
              <IonItem>
                <IonLabel position="stacked">Data da Falta</IonLabel>
                <IonDatetime
                  value={novaJustificativa.data}
                  onIonChange={e => {
                    const value = e.detail.value;
                    setNovaJustificativa({
                      ...novaJustificativa,
                      data: Array.isArray(value) ? value[0] : value || ''
                    });
                  }}
                  presentation="date"
                />
              </IonItem>
              <IonItem>
                <IonLabel position="stacked">Motivo</IonLabel>
                <IonSelect
                  value={novaJustificativa.motivo}
                  onIonChange={e => setNovaJustificativa({...novaJustificativa, motivo: e.detail.value})}
                >
                  <IonSelectOption value="consulta">Consulta Médica</IonSelectOption>
                  <IonSelectOption value="saude">Problemas de Saúde</IonSelectOption>
                  <IonSelectOption value="familia">Compromisso Familiar</IonSelectOption>
                  <IonSelectOption value="outro">Outro</IonSelectOption>
                </IonSelect>
              </IonItem>
              <IonItem>
                <IonLabel position="stacked">Observação</IonLabel>
                <IonTextarea
                  value={novaJustificativa.observacao}
                  onIonChange={e => setNovaJustificativa({...novaJustificativa, observacao: e.detail.value!})}
                  rows={4}
                  placeholder="Descreva o motivo da falta em detalhes..."
                />
              </IonItem>
            </IonList>
            <div style={{ padding: 16 }}>
              <IonButton expand="block" onClick={handleSubmit}>
                Enviar Justificativa
              </IonButton>
            </div>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default ResponsavelJustificativas; 