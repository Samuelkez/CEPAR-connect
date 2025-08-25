import React, { useState, useEffect } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonFab, IonFabButton, IonIcon, IonButton
} from '@ionic/react';
import { add, create, trash } from 'ionicons/icons';

const CoordenadorJustificativas: React.FC = () => {
  const [justificativas, setJustificativas] = useState<any[]>([]);

  useEffect(() => {
    // Buscar justificativas do Firestore aqui
    setJustificativas([]); // Substitua pela busca real
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Gerenciar Justificativas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {justificativas.map((j, idx) => (
            <IonItem key={idx}>
              <IonLabel>{j.titulo || 'Justificativa'}</IonLabel>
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

export default CoordenadorJustificativas; 