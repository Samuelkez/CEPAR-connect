import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonAvatar, IonButton, IonIcon } from '@ionic/react';
import { personOutline, mailOutline, schoolOutline, logOutOutline } from 'ionicons/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useHistory } from 'react-router-dom';
import './styles.css';

const Perfil: React.FC = () => {
  const { user, logout } = useAuth();
  const history = useHistory();

  const handleLogout = async () => {
    try {
      await logout();
      history.push('/home');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Meu Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="profile-header">
          <IonAvatar className="profile-avatar">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || 'Usuário'} />
            ) : (
              <div className="avatar-placeholder">
                {user.displayName?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
          </IonAvatar>
          <h2>{user.displayName || 'Usuário'}</h2>
        </div>

        <IonList>
          <IonItem>
            <IonIcon icon={mailOutline} slot="start" />
            <IonLabel>
              <h2>Email</h2>
              <p>{user.email}</p>
            </IonLabel>
          </IonItem>

          <IonItem>
            <IonIcon icon={schoolOutline} slot="start" />
            <IonLabel>
              <h2>Tipo de Usuário</h2>
              <p>{user.tipo.charAt(0).toUpperCase() + user.tipo.slice(1)}</p>
            </IonLabel>
          </IonItem>
        </IonList>

        <div className="ion-padding">
          <IonButton expand="block" color="danger" onClick={handleLogout}>
            <IonIcon icon={logOutOutline} slot="start" />
            Sair
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Perfil; 