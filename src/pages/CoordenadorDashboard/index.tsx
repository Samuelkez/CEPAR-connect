import React from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonTitle,
} from '@ionic/react';
import {
  notificationsOutline,
  calendarOutline,
  warningOutline,
  documentTextOutline,
  homeOutline,
  settingsOutline,
  personCircleOutline,
  megaphoneOutline,
  folderOutline,
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import './styles.css';
import { useAuth } from '../../contexts/AuthContext';
import BackgroundPattern from '../../components/BackgroundPattern';

console.log('Renderizando CoordenadorDashboard');

const CoordenadorDashboard: React.FC = () => {
  const history = useHistory();
  const { user } = useAuth();

  const handleLogout = () => {
    history.push('/login');
  };

  return (
    <IonPage>
      <BackgroundPattern />
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c', '--color': 'white' }}>
          <IonButtons slot="start">
            <IonButton onClick={handleLogout}>
              <IonIcon icon={homeOutline} style={{ color: 'white', fontSize: '24px' }} />
            </IonButton>
          </IonButtons>
          <IonTitle style={{ color: 'white' }}>Painel do Coordenador</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon icon={settingsOutline} style={{ color: 'white' }} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="profile-section">
          <div className="profile-photo">
            <IonIcon icon={personCircleOutline} className="photo-placeholder" />
          </div>
          <div className="profile-info">
            <h2 className="coordinator-name">{user?.displayName || 'Coordenador'}</h2>
            <p className="coordinator-department">Departamento de Educação</p>
          </div>
        </div>

        <IonGrid className="menu-grid">
          <IonRow>
            <IonCol size="6">
              <div className="menu-item" onClick={() => history.push('/coordenador/gerenciar-notificacoes')}>
                <IonIcon icon={notificationsOutline} className="menu-icon" />
                <p>Gerenciar Notificações</p>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="menu-item" onClick={() => history.push('/coordenador/avisos')}>
                <IonIcon icon={megaphoneOutline} className="menu-icon" />
                <p>Gerenciar Avisos</p>
              </div>
            </IonCol>
          </IonRow>
          <IonRow>
            <IonCol size="6">
              <div className="menu-item" onClick={() => history.push('/coordenador/horarios')}>
                <IonIcon icon={calendarOutline} className="menu-icon" />
                <p>Gerenciar Horários</p>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="menu-item" onClick={() => history.push('/coordenador/justificativas')}>
                <IonIcon icon={documentTextOutline} className="menu-icon" />
                <p>Gerenciar Justificativas</p>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default CoordenadorDashboard;
