import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonToggle, IonButton, IonIcon, IonAlert } from '@ionic/react';
import { notificationsOutline, languageOutline, moonOutline, logOutOutline } from 'ionicons/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useHistory } from 'react-router-dom';
import './styles.css';

const Configuracoes: React.FC = () => {
  const { logout } = useAuth();
  const history = useHistory();
  const [showLogoutAlert, setShowLogoutAlert] = useState(false);
  const [notificacoes, setNotificacoes] = useState(true);
  const [temaEscuro, setTemaEscuro] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      history.push('/home');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Configurações</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonIcon icon={notificationsOutline} slot="start" />
            <IonLabel>Notificações</IonLabel>
            <IonToggle
              checked={notificacoes}
              onIonChange={e => setNotificacoes(e.detail.checked)}
            />
          </IonItem>

          <IonItem>
            <IonIcon icon={languageOutline} slot="start" />
            <IonLabel>Idioma</IonLabel>
            <IonLabel slot="end" color="medium">Português</IonLabel>
          </IonItem>

          <IonItem>
            <IonIcon icon={moonOutline} slot="start" />
            <IonLabel>Tema Escuro</IonLabel>
            <IonToggle
              checked={temaEscuro}
              onIonChange={e => setTemaEscuro(e.detail.checked)}
            />
          </IonItem>
        </IonList>

        <div className="ion-padding">
          <IonButton expand="block" color="danger" onClick={() => setShowLogoutAlert(true)}>
            <IonIcon icon={logOutOutline} slot="start" />
            Sair
          </IonButton>
        </div>

        <IonAlert
          isOpen={showLogoutAlert}
          onDidDismiss={() => setShowLogoutAlert(false)}
          header="Sair"
          message="Tem certeza que deseja sair?"
          buttons={[
            {
              text: 'Cancelar',
              role: 'cancel',
              cssClass: 'secondary'
            },
            {
              text: 'Sair',
              handler: handleLogout
            }
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Configuracoes; 