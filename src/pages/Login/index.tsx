import React from 'react';
import { IonContent, IonPage, IonButton, IonIcon } from '@ionic/react';
import { personOutline, peopleOutline, laptopOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import BackgroundPattern from '../../components/BackgroundPattern';
import './styles.css';

const Login: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <BackgroundPattern />
      <IonContent className="login-home-content">
        <div className="login-home-container">
          <img src="/assets/images/logos/cepar-logo.png" alt="CEPAR Connect" className="login-logo" />
          <div className="login-home-options">
            <div className="icon-button">
              <IonIcon icon={personOutline} className="role-icon" />
            </div>
            <IonButton expand="block" className="role-button" onClick={() => history.push('/professor/login')}>
              Professor
            </IonButton>
            <div className="icon-button">
              <IonIcon icon={laptopOutline} className="role-icon" />
            </div>
            <IonButton expand="block" className="role-button" onClick={() => history.push('/coordenador/login')}>
              Coordenador
            </IonButton>
            <div className="icon-button">
              <IonIcon icon={peopleOutline} className="role-icon" />
            </div>
            <IonButton expand="block" className="role-button" onClick={() => history.push('/responsavel/login')}>
              Responsáveis
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login; 