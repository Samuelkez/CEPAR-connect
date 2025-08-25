import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonChip,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonModal,
  IonItemDivider,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonInput,
  IonDatetime,
  IonButtons,
  IonBackButton,
} from '@ionic/react';
import {
  add,
  calendar,
  time,
  checkmarkCircle,
  closeCircle,
  warning,
  school,
  documentText,
  documentTextOutline,
  timeOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  calendarOutline,
  addCircleOutline,
} from 'ionicons/icons';
import './styles.css';
import BackgroundPattern from '../../components/BackgroundPattern';

interface Justificativa {
  id: string;
  data: string;
  materia: string;
  professor: string;
  status: 'pendente' | 'aprovada' | 'rejeitada';
  justificativa: string;
}

const Justificativas: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [materia, setMateria] = useState('');
  const [justificativa, setJustificativa] = useState('');

  // Dados de exemplo
  const [justificativas, setJustificativas] = useState<Justificativa[]>([
    {
      id: '1',
      data: '2024-03-25',
      materia: 'Matemática',
      professor: 'Prof. Silva',
      status: 'aprovada',
      justificativa: 'Consulta médica',
    },
    {
      id: '2',
      data: '2024-03-24',
      materia: 'Física',
      professor: 'Prof. Santos',
      status: 'pendente',
      justificativa: 'Compromisso familiar',
    },
    {
      id: '3',
      data: '2024-03-23',
      materia: 'Química',
      professor: 'Prof. Oliveira',
      status: 'rejeitada',
      justificativa: 'Motivo não aceito',
    },
  ]);

  const handleSubmit = () => {
    const novaJustificativa: Justificativa = {
      id: Date.now().toString(),
      data: selectedDate,
      materia,
      professor: 'Prof. Exemplo', // Isso viria do backend
      status: 'pendente',
      justificativa,
    };

    setJustificativas([...justificativas, novaJustificativa]);
    setShowModal(false);
    limparFormulario();
  };

  const limparFormulario = () => {
    setSelectedDate('');
    setMateria('');
    setJustificativa('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aprovada':
        return 'success';
      case 'pendente':
        return 'warning';
      case 'rejeitada':
        return 'danger';
      default:
        return 'medium';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'aprovada':
        return checkmarkCircleOutline;
      case 'pendente':
        return timeOutline;
      case 'rejeitada':
        return closeCircleOutline;
      default:
        return documentTextOutline;
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/responsaveis-dashboard" />
          </IonButtons>
          <IonTitle>Justificativas de Falta</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonGrid>
          <IonRow>
            <IonCol size="12">
              <IonCard className="resumo-card">
                <IonCardHeader>
                  <IonCardTitle>Resumo de Justificativas</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <div className="resumo-stats">
                    <div className="stat-item">
                      <IonBadge color="success">
                        {justificativas.filter(j => j.status === 'aprovada').length}
                      </IonBadge>
                      <span>Aprovadas</span>
                    </div>
                    <div className="stat-item">
                      <IonBadge color="warning">
                        {justificativas.filter(j => j.status === 'pendente').length}
                      </IonBadge>
                      <span>Pendentes</span>
                    </div>
                    <div className="stat-item">
                      <IonBadge color="danger">
                        {justificativas.filter(j => j.status === 'rejeitada').length}
                      </IonBadge>
                      <span>Rejeitadas</span>
                    </div>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>

        <IonList>
          {justificativas.map(justificativa => (
            <IonItem key={justificativa.id} className="justificativa-item">
              <IonIcon
                icon={getStatusIcon(justificativa.status)}
                slot="start"
                color={getStatusColor(justificativa.status)}
              />
              <IonLabel>
                <h2>{justificativa.materia}</h2>
                <p>{justificativa.justificativa}</p>
                <div className="justificativa-meta">
                  <IonChip color="primary">
                    <IonIcon icon={calendarOutline} />
                    <IonLabel>{new Date(justificativa.data).toLocaleDateString('pt-BR')}</IonLabel>
                  </IonChip>
                  <IonChip color="secondary">
                    <IonIcon icon={documentTextOutline} />
                    <IonLabel>{justificativa.professor}</IonLabel>
                  </IonChip>
                </div>
              </IonLabel>
              <IonBadge color={getStatusColor(justificativa.status)}>
                {justificativa.status === 'aprovada'
                  ? 'Aprovada'
                  : justificativa.status === 'pendente'
                  ? 'Pendente'
                  : 'Rejeitada'}
              </IonBadge>
            </IonItem>
          ))}
        </IonList>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Nova Justificativa</IonTitle>
              <IonButtons slot="end">
                <IonButton className="modal-close-button" onClick={() => setShowModal(false)}>Cancelar</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonGrid>
              <IonRow>
                <IonCol size="12">
                  <IonCard>
                    <IonCardContent>
                      <IonDatetime
                        presentation="date"
                        value={selectedDate}
                        onIonChange={e => {
                          const value = e.detail.value;
                          if (typeof value === 'string') {
                            setSelectedDate(value);
                          }
                        }}
                      />
                      <IonSelect
                        placeholder="Selecione a matéria"
                        value={materia}
                        onIonChange={e => setMateria(e.detail.value)}
                      >
                        <IonSelectOption value="matematica">Matemática</IonSelectOption>
                        <IonSelectOption value="fisica">Física</IonSelectOption>
                        <IonSelectOption value="quimica">Química</IonSelectOption>
                        <IonSelectOption value="biologia">Biologia</IonSelectOption>
                        <IonSelectOption value="portugues">Português</IonSelectOption>
                      </IonSelect>
                      <IonTextarea
                        placeholder="Digite a justificativa da falta..."
                        value={justificativa}
                        onIonChange={e => setJustificativa(e.detail.value!)}
                        className="justificativa-textarea"
                      />
                      <IonButton expand="block" color="success" onClick={handleSubmit}>
                        Enviar Justificativa
                      </IonButton>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Justificativas;
