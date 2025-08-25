import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonList,
  IonItem,
  IonIcon,
  IonBadge,
  IonModal,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonTextarea,
  IonButtons,
  IonBackButton,
  IonToast,
  useIonAlert
} from '@ionic/react';
import { timeOutline, bookOutline, alertCircleOutline, chatbubbleOutline, checkmarkOutline, trash } from 'ionicons/icons';
import { notificacoesService, alunosService, Aluno } from '../firebase/services';
import { useAuth } from '../contexts/AuthContext';
import '../styles/notificacoes.css';

const tabs = [
  { value: 'todas', label: 'Todas' },
  { value: 'nao_lidas', label: 'Não Lidas' },
  { value: 'presenca', label: 'Presença' },
  { value: 'academico', label: 'Acadêmico' }
];

const getBadgeColor = (tipo) => {
  switch (tipo) {
    case 'presenca': return 'danger';
    case 'academico': return 'success';
    case 'comportamento': return 'warning';
    default: return 'medium';
  }
};

const ResponsavelNotificacoes: React.FC = () => {
  const [tab, setTab] = useState('todas');
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [justificativa, setJustificativa] = useState('');
  const [notificacoes, setNotificacoes] = useState<any[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { user } = useAuth();
  const [presentAlert] = useIonAlert();

  useEffect(() => {
    const fetchNotificacoes = async () => {
      if (user && user.email) {
        try {
          const ra = user.email.split('@')[0];
          // Buscar notificações diretamente pelo RA no campo 'destinatarios'
          const lista = await notificacoesService.buscarPorDestinatario(ra);
          setNotificacoes(lista);
        } catch (error) {
          console.error("Erro ao buscar notificações do responsável:", error);
          setNotificacoes([]);
        }
      }
    };
    fetchNotificacoes();
  }, [user]);

  const filtrar = (n: any) => {
    if (tab === 'todas') return true;
    if (tab === 'nao_lidas') return n.lida === false;
    return n.tipo === tab;
  };

  const handleItemClick = async (id: string) => {
    setSelected(id);
    setShowModal(true);
    const notificacao = notificacoes.find(n => n.id === id);
    if (notificacao && notificacao.lida === false) {
      await notificacoesService.atualizar(id, { lida: true });
      setNotificacoes(prev => prev.map(n => n.id === id ? { ...n, lida: true } : n));
    }
  };

  const handleJustificar = () => {
    setJustificativa('');
    setShowModal(false);
  };

  const notificacaoSelecionada = notificacoes.find(n => n.id === selected);

  const excluirNotificacao = async (id: string) => {
    presentAlert({
      header: 'Confirmação',
      message: 'Você tem certeza que deseja apagar esta notificação?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Apagar',
          role: 'destructive',
          handler: async () => {
            try {
              await notificacoesService.excluir(id);
              setNotificacoes(prev => prev.filter(n => n.id !== id));
            } catch (e) {
              setToastMessage('Erro ao apagar notificação!');
              setShowToast(true);
            }
          },
        },
      ],
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/responsavel/dashboard" />
          </IonButtons>
          <IonTitle>Notificações</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonSegment value={tab} onIonChange={e => setTab(String(e.detail.value))}>
          {tabs.map(t => (
            <IonSegmentButton key={t.value} value={t.value}>
              <IonLabel>{t.label}</IonLabel>
            </IonSegmentButton>
          ))}
        </IonSegment>
        <div className="notificacoes-container">
          {notificacoes.filter(filtrar).length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px', color: '#666', fontSize: '16px' }}>
              Não há notificações para exibir
            </div>
          ) : (
            notificacoes.filter(filtrar).map(n => (
              <div className="notificacao-item" key={n.id}>
                <div className="notificacao-conteudo">
                  <div className="notificacao-titulo">{n.titulo}</div>
                  <div className="notificacao-mensagem">{n.mensagem}</div>
                  <div className="notificacao-data">{n.data?.toDate ? n.data.toDate().toLocaleDateString('pt-BR') : n.data}</div>
                </div>
                <button
                  className="btn-apagar-notificacao"
                  onClick={() => excluirNotificacao(n.id)}
                  title="Apagar notificação"
                >
                  <IonIcon icon={trash} className="icon-lixeira" />
                </button>
              </div>
            ))
          )}
        </div>
        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          {notificacaoSelecionada && (
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>{notificacaoSelecionada.titulo}</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <p>{notificacaoSelecionada.mensagem}</p>
                <p style={{ color: '#8bc34a', fontSize: 13 }}>
                  {notificacaoSelecionada.data?.toDate ? notificacaoSelecionada.data.toDate().toLocaleDateString('pt-BR') : notificacaoSelecionada.data}
                </p>
                {notificacaoSelecionada.tipo === 'presenca' && (
                  <>
                    <IonTextarea
                      placeholder="Digite aqui a justificativa da falta..."
                      value={justificativa}
                      onIonChange={e => setJustificativa(e.detail.value!)}
                    />
                    <IonButton expand="block" color="success" onClick={handleJustificar} style={{ marginTop: 12 }}>
                      <IonIcon icon={checkmarkOutline} slot="start" />
                      Enviar Justificativa
                    </IonButton>
                  </>
                )}
              </IonCardContent>
            </IonCard>
          )}
        </IonModal>
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
          color={toastMessage.includes('sucesso') ? 'success' : 'danger'}
        />
      </IonContent>
    </IonPage>
  );
};

export default ResponsavelNotificacoes; 