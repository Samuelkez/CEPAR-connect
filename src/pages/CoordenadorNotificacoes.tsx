import React, { useState, useEffect } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonFab, IonFabButton, IonIcon, IonButton, IonButtons, IonBackButton
} from '@ionic/react';
import { add, create, trash } from 'ionicons/icons';
import BackgroundPattern from '../components/BackgroundPattern';

const CoordenadorNotificacoes: React.FC = () => {
  const [notificacoes, setNotificacoes] = useState<any[]>([]);

  useEffect(() => {
    // Buscar notificações do Firestore aqui
    setNotificacoes([]); // Substitua pela busca real
  }, []);

  return (
    <IonPage>
      <BackgroundPattern />
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Gerenciar Notificações</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <h2>Teste: Gerenciar Notificações</h2>
        <IonList>
          {notificacoes.map((n, idx) => (
            <IonItem key={idx}>
              <IonLabel>{n.titulo || 'Notificação'}</IonLabel>
              <IonButton slot="end" color="medium"><IonIcon icon={create} /></IonButton>
              <IonButton slot="end" color="danger"><IonIcon icon={trash} /></IonButton>
            </IonItem>
          ))}
        </IonList>
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton color="primary">
            <IonIcon icon={add} style={{ color: '#fff' }} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default CoordenadorNotificacoes; 