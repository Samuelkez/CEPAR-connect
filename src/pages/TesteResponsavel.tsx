import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
} from '@ionic/react';

const TesteResponsavel: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Teste Responsável</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Teste Responsável</h2>
          <p>Esta página está funcionando!</p>
          <IonButton routerLink="/login">Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TesteResponsavel; 