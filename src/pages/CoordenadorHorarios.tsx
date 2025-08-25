import React, { useState, useEffect } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonFab, IonFabButton, IonIcon, IonButton
} from '@ionic/react';
import { add, create, trash } from 'ionicons/icons';

const CoordenadorHorarios: React.FC = () => {
  const [horarios, setHorarios] = useState<any[]>([]);

  useEffect(() => {
    // Buscar horários do Firestore aqui
    setHorarios([]); // Substitua pela busca real
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Gerenciar Horários</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {horarios.map((h, idx) => (
            <IonItem key={idx}>
              <IonLabel>{h.titulo || 'Horário'}</IonLabel>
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

export default CoordenadorHorarios; 