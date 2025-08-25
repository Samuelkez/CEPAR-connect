import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonBackButton,
} from '@ionic/react';

const ResponsaveisLogin: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>Login Responsável</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Login Responsável</h2>
          <p>Página de teste funcionando!</p>
          <IonButton routerLink="/login">Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ResponsaveisLogin; 