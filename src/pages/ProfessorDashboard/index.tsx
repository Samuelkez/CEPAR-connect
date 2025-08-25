import React from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { homeOutline, settingsOutline, personCircleOutline, notificationsOutline, calendarOutline, megaphoneOutline } from 'ionicons/icons';
import './styles.css';
import { useAuth } from '../../contexts/AuthContext';
import BackgroundPattern from '../../components/BackgroundPattern';

const ProfessorDashboard: React.FC = () => {
  const history = useHistory();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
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
          <IonTitle style={{ color: 'white' }}>Painel do Professor</IonTitle>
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
            <IonIcon icon={personCircleOutline} className="photo-placeholder" aria-hidden="true" />
          </div>
          <div className="profile-info">
            <h2 className="professor-name">Nome do Professor</h2>
            <p className="professor-department">Departamento de Educação</p>
          </div>
        </div>

        <div style={{ marginTop: 8 }}>
          <IonCard className="menu-item" style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.08)' }} onClick={() => history.push('/professor/notificacoes')}>
            <IonCardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <IonIcon icon={notificationsOutline} className="menu-icon" />
                <p>Notificações</p>
            </IonCardContent>
          </IonCard>
          <IonCard className="menu-item" style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.08)' }} onClick={() => history.push('/professor/horarios')}>
            <IonCardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <IonIcon icon={calendarOutline} className="menu-icon" />
              <p>Horários</p>
            </IonCardContent>
          </IonCard>
          <IonCard className="menu-item" style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.08)' }} onClick={() => history.push('/professor/avisos')}>
            <IonCardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <IonIcon icon={megaphoneOutline} className="menu-icon" />
                <p>Avisos</p>
            </IonCardContent>
          </IonCard>
              </div>
      </IonContent>
    </IonPage>
  );
};

export default ProfessorDashboard;