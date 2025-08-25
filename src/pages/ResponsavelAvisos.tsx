import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonIcon,
  IonChip,
  IonLabel,
  IonBadge,
  IonButtons,
  IonBackButton
} from '@ionic/react';
import { 
  megaphoneOutline, 
  calendarOutline, 
  schoolOutline, 
  trophyOutline,
  timeOutline
} from 'ionicons/icons';
import { avisosService } from '../firebase/services';

const tipos = {
  evento: { nome: 'Evento', cor: '#2196F3', icone: calendarOutline },
  feriado: { nome: 'Feriado', cor: '#4CAF50', icone: calendarOutline },
  competicao: { nome: 'Competição', cor: '#FFC107', icone: trophyOutline },
  academico: { nome: 'Acadêmico', cor: '#00BCD4', icone: schoolOutline },
  reuniao: { nome: 'Reunião', cor: '#2196F3', icone: megaphoneOutline }
};
const prioridades = {
  alta: { texto: 'Urgente', cor: '#f44336' },
  media: { texto: 'Importante', cor: '#FFC107' },
  normal: { texto: 'Normal', cor: '#4CAF50' }
};

const ResponsavelAvisos: React.FC = () => {
  const [avisos, setAvisos] = useState<any[]>([]);

  useEffect(() => {
    const fetchAvisos = async () => {
      const lista = await avisosService.listar();
      setAvisos(lista);
    };
    fetchAvisos();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/responsavel/dashboard" />
          </IonButtons>
          <IonTitle>Avisos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" style={{ background: '#fafbfc' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', padding: '16px 0' }}>
          {avisos.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#888', marginTop: 32, fontSize: 18 }}>
              Sem avisos no momento
            </div>
          ) : (
            avisos.map(aviso => {
              const tipo = tipos[aviso.tipo] || tipos.evento;
              const prioridade = prioridades[aviso.prioridade] || prioridades.normal;
              return (
                <div
                  key={aviso.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#f7f8fa',
                    borderRadius: 14,
                    boxShadow: '0 2px 8px 0 rgba(60,60,60,0.07)',
                    borderLeft: `5px solid ${prioridade.cor}`,
                    marginBottom: 22,
                    padding: '18px 24px 12px 24px',
                    position: 'relative',
                    minWidth: 0
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 17, color: '#222', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{aviso.titulo}</div>
                    <span style={{
                      background: prioridade.cor,
                      color: '#fff',
                      borderRadius: 8,
                      padding: '6px 18px',
                      fontWeight: 600,
                      fontSize: 15,
                      marginLeft: 16
                    }}>{prioridade.texto}</span>
                  </div>
                  <div style={{ color: '#6a6a6a', fontSize: 15, marginBottom: 10 }}>{aviso.mensagem}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 2 }}>
                    <span style={{ display: 'flex', alignItems: 'center', background: '#eaf6e6', borderRadius: 8, padding: '4px 12px', fontSize: 15, color: '#207c3a', fontWeight: 500 }}>
                      <IonIcon icon={timeOutline} style={{ fontSize: 18, marginRight: 6 }} />
                      {(() => {
                        if (!aviso.data) return '';
                        const d = typeof aviso.data === 'string' ? new Date(aviso.data) : aviso.data.toDate ? aviso.data.toDate() : aviso.data;
                        return d instanceof Date && !isNaN(d.getTime()) ? d.toLocaleDateString('pt-BR') : aviso.data;
                      })()}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', background: '#e3f2fd', borderRadius: 8, padding: '4px 12px', fontSize: 15, color: tipo.cor, fontWeight: 500 }}>
                      <IonIcon icon={tipo.icone} style={{ fontSize: 18, marginRight: 6 }} />
                      {tipo.nome}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ResponsavelAvisos; 