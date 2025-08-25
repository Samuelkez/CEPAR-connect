import React, { useEffect, useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonLoading } from '@ionic/react';
import { useParams } from 'react-router-dom';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import './styles.css';

interface Aviso {
  id: string;
  titulo: string;
  mensagem: string;
  data: string;
  autor: string;
  prioridade: 'baixa' | 'media' | 'alta';
}

const AvisoDetalhe: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAviso = async () => {
      try {
        const db = getFirestore();
        const avisoDoc = await getDoc(doc(db, 'avisos', id));
        
        if (avisoDoc.exists()) {
          setAviso({ id: avisoDoc.id, ...avisoDoc.data() } as Aviso);
        }
      } catch (error) {
        console.error('Erro ao buscar aviso:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAviso();
  }, [id]);

  if (loading) {
    return (
      <IonPage>
        <IonContent>
          <IonLoading isOpen={true} message="Carregando..." />
        </IonContent>
      </IonPage>
    );
  }

  if (!aviso) {
    return (
      <IonPage>
        <IonContent>
          <div className="ion-padding">
            <h2>Aviso não encontrado</h2>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/avisos" />
          </IonButtons>
          <IonTitle>Detalhes do Aviso</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>{aviso.titulo}</IonCardTitle>
            <IonCardSubtitle>
              {new Date(aviso.data).toLocaleDateString('pt-BR')} - {aviso.autor}
            </IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent>
            <p>{aviso.mensagem}</p>
            <div className={`prioridade ${aviso.prioridade}`}>
              Prioridade: {aviso.prioridade.charAt(0).toUpperCase() + aviso.prioridade.slice(1)}
            </div>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default AvisoDetalhe; 