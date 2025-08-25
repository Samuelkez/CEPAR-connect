import React, { useEffect, useState } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonTitle,
} from '@ionic/react';
import {
  notificationsOutline,
  calendarOutline,
  warningOutline,
  documentTextOutline,
  homeOutline,
  settingsOutline,
  personCircleOutline,
  logOutOutline,
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { alunosService, notificacoesService } from '../../firebase/services';
import './styles.css';
import BackgroundPattern from '../../components/BackgroundPattern';

const ResponsaveisDashboard: React.FC = () => {
  const history = useHistory();
  const { user, logout } = useAuth();
  const [aluno, setAluno] = useState<any>(null);
  const [temNotificacoesNaoLidas, setTemNotificacoesNaoLidas] = useState(false);

  useEffect(() => {
    const fetchAluno = async () => {
      if (user && user.email) {
        // Extrai o RA do e-mail (ex: 123456@responsavel.com)
        const ra = user.email.split('@')[0];
        const alunoData = await alunosService.buscarPorRA(ra);
        if (alunoData) {
          const alunoTyped = alunoData as import('../../firebase/services').Aluno;
          setAluno(alunoTyped);
          // Buscar notificações não lidas para o responsável
          const responsavelId = alunoTyped.responsavelId || (alunoTyped as any).responsavel;
          if (responsavelId) {
                              const notificacoes = await notificacoesService.buscarNaoLidasPorDestinatario(responsavelId);
            setTemNotificacoesNaoLidas(notificacoes.length > 0);
          }
        }
      }
    };
    fetchAluno();
  }, [user]);

  const navegarPara = (rota: string) => {
    history.push(rota);
  };

  const handleLogout = async () => {
    await logout();
    history.push('/login');
  };

  return (
    <IonPage>
      <BackgroundPattern />
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c', '--color': 'white' }}>
          <IonButtons slot="start">
            <IonButton onClick={handleLogout}>
              <IonIcon icon={homeOutline} style={{ color: 'white', fontSize: '24px' }} />
            </IonButton>
          </IonButtons>
          <IonTitle style={{ color: 'white' }}>Painel dos Responsáveis</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon icon={settingsOutline} style={{ color: 'white' }} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="profile-section">
          <div className="profile-photo">
            <IonIcon icon={personCircleOutline} className="photo-placeholder" />
          </div>
          <div className="profile-info">
            <h2 className="student-name">{aluno ? aluno.nome : 'Carregando...'}</h2>
            <p className="student-ra">RA: {aluno ? aluno.ra : '---'}</p>
            <p className="student-class">Turma: {aluno ? aluno.turma : '---'}</p>
          </div>
        </div>

        <IonGrid className="menu-grid">
          <IonRow>
            <IonCol size="6">
              <div className="menu-item" onClick={() => navegarPara('/responsavel/notificacoes')} style={{ position: 'relative' }}>
                <IonIcon icon={notificationsOutline} className="menu-icon" />
                {temNotificacoesNaoLidas && (
                  <span style={{
                    position: 'absolute',
                    top: 8,
                    right: 28,
                    width: 12,
                    height: 12,
                    background: 'red',
                    borderRadius: '50%',
                    border: '2px solid white',
                    zIndex: 2
                  }} />
                )}
                <p>Notificações</p>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="menu-item" onClick={() => navegarPara('/responsavel/horarios')}>
                <IonIcon icon={calendarOutline} className="menu-icon" />
                <p>Horário</p>
              </div>
            </IonCol>
          </IonRow>
          <IonRow>
            <IonCol size="6">
              <div className="menu-item" onClick={() => navegarPara('/responsavel/avisos')}>
                <IonIcon icon={warningOutline} className="menu-icon" />
                <p>Avisos</p>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="menu-item" onClick={() => navegarPara('/responsavel/justificativas')}>
                <IonIcon icon={documentTextOutline} className="menu-icon" />
                <p>Justificativa de falta</p>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default ResponsaveisDashboard;
